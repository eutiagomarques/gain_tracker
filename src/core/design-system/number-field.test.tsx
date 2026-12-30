import { fireEvent, render, screen, userEvent } from '@testing-library/react-native';
import { useState } from 'react';

import { NumberField } from './number-field';

jest.useFakeTimers();

const onChangeValue = jest.fn();

function LoadField({ initial = null }: { initial?: number | null }) {
  const [value, setValue] = useState(initial);
  return (
    <NumberField
      label="Carga (kg)"
      value={value}
      maxFractionDigits={2}
      onChangeValue={(next) => {
        onChangeValue(next);
        setValue(next);
      }}
    />
  );
}

describe('NumberField', () => {
  beforeEach(() => onChangeValue.mockClear());

  it('shows the value with a decimal comma and is found by its label', async () => {
    await render(<LoadField initial={97.5} />);
    expect(screen.getByLabelText('Carga (kg)')).toHaveDisplayValue('97,5');
  });

  it('keeps the separator while the fraction is being typed', async () => {
    await render(<LoadField />);
    const input = screen.getByLabelText('Carga (kg)');
    await userEvent.setup().type(input, '97,', { skipBlur: true });
    expect(input).toHaveDisplayValue('97,');
    expect(onChangeValue).toHaveBeenLastCalledWith(97);
  });

  it('normalizes the text on blur', async () => {
    await render(<LoadField />);
    const input = screen.getByLabelText('Carga (kg)');
    await userEvent.setup().type(input, '97.50');
    expect(onChangeValue).toHaveBeenLastCalledWith(97.5);
    expect(input).toHaveDisplayValue('97,5');
  });

  it('reports an empty field as null, not zero', async () => {
    await render(<LoadField initial={80} />);
    await userEvent.setup().clear(screen.getByLabelText('Carga (kg)'));
    expect(onChangeValue).toHaveBeenLastCalledWith(null);
  });

  it('accepts only whole numbers by default', async () => {
    const onChange = jest.fn();
    await render(<NumberField label="Repetições" value={null} onChangeValue={onChange} />);
    const input = screen.getByLabelText('Repetições');
    expect(input).toHaveProp('keyboardType', 'number-pad');
    await fireEvent.changeText(input, '8,5');
    expect(onChange).toHaveBeenLastCalledWith(8);
  });

  it('keeps the accessible name when the visible label is hidden', async () => {
    await render(
      <NumberField labelHidden label="Repetições" value={5} onChangeValue={jest.fn()} />,
    );
    expect(screen.queryByText('Repetições')).not.toBeOnTheScreen();
    expect(screen.getByLabelText('Repetições')).toHaveDisplayValue('5');
  });

  it('cannot be edited when disabled', async () => {
    await render(<NumberField disabled label="Carga" value={5} onChangeValue={onChangeValue} />);
    const input = screen.getByLabelText('Carga');
    expect(input).toBeDisabled();
    await userEvent.setup().type(input, '9');
    expect(onChangeValue).not.toHaveBeenCalled();
  });
});
