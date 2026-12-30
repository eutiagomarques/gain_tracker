import { fireEvent, render, screen, userEvent } from '@testing-library/react-native';
import * as Haptics from 'expo-haptics';
import Trash2 from 'lucide-react-native/icons/trash-2';
import { useState } from 'react';
import * as ReactNative from 'react-native';

import { Button } from './button';
import { Card } from './card';
import { NumberField, type NumberFieldProps } from './number-field';
import { SetCheck } from './set-check';
import { Text } from './text';
import { colors, spacing } from './tokens';

jest.useFakeTimers();

describe('Button', () => {
  it('is a named button and responds to a press', async () => {
    const onPress = jest.fn();
    await render(<Button label="Concluir treino" onPress={onPress} />);
    await userEvent.press(screen.getByRole('button', { name: 'Concluir treino' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it.each([{ disabled: true }, { loading: true }])('does not fire with %p', async (state) => {
    const onPress = jest.fn();
    await render(<Button label="Concluir treino" onPress={onPress} {...state} />);
    const button = screen.getByRole('button', { name: 'Concluir treino' });
    await userEvent.press(button);
    expect(button).toBeDisabled();
    expect(onPress).not.toHaveBeenCalled();
  });

  it('announces it is busy while loading', async () => {
    await render(<Button label="Salvando" loading />);
    expect(screen.getByRole('button', { name: 'Salvando' })).toBeBusy();
  });

  it('has a 48 px target, and 56 px during a workout', async () => {
    await render(
      <>
        <Button variant="danger" icon={Trash2} label="Descartar" />
        <Button size="touch-workout" label="Adicionar série" />
      </>,
    );
    expect(screen.getByRole('button', { name: 'Descartar' })).toHaveStyle({
      minHeight: spacing.touch,
    });
    expect(screen.getByRole('button', { name: 'Adicionar série' })).toHaveStyle({
      minHeight: spacing['touch-workout'],
    });
  });
});

describe('SetCheck', () => {
  function Harness() {
    const [checked, setChecked] = useState(false);
    return <SetCheck label="Concluir série 4" checked={checked} onCheckedChange={setChecked} />;
  }

  it('completes and undoes with one tap, with haptics only when completing', async () => {
    await render(<Harness />);
    const check = () => screen.getByRole('checkbox', { name: 'Concluir série 4' });
    expect(check()).not.toBeChecked();

    await userEvent.press(check());
    expect(check()).toBeChecked();

    await userEvent.press(check());
    expect(check()).not.toBeChecked();
    expect(Haptics.impactAsync).toHaveBeenCalledTimes(1);
  });

  it('completes the set even when the device rejects haptics', async () => {
    jest.mocked(Haptics.impactAsync).mockRejectedValueOnce(new Error('No haptic engine'));
    await render(<Harness />);
    await userEvent.press(screen.getByRole('checkbox'));
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('does nothing when disabled', async () => {
    const onCheckedChange = jest.fn();
    await render(
      <SetCheck
        disabled
        label="Concluir série"
        checked={false}
        onCheckedChange={onCheckedChange}
      />,
    );
    await userEvent.press(screen.getByRole('checkbox'));
    expect(screen.getByRole('checkbox')).toBeDisabled();
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it('has a 56 px target', async () => {
    await render(<Harness />);
    expect(screen.getByRole('checkbox')).toHaveStyle({
      minWidth: spacing['touch-workout'],
      minHeight: spacing['touch-workout'],
    });
  });
});

describe('NumberField', () => {
  const onChange = jest.fn();

  function Harness({ initial, ...props }: { initial: number | null } & Partial<NumberFieldProps>) {
    const [value, setValue] = useState(initial);
    return (
      <NumberField
        label="Carga"
        decimalPlaces={2}
        {...props}
        value={value}
        onChangeValue={(next) => {
          onChange(next);
          setValue(next);
        }}
      />
    );
  }

  beforeEach(() => onChange.mockClear());

  it('shows the value with a comma', async () => {
    await render(<Harness initial={97.5} />);
    expect(screen.getByLabelText('Carga')).toHaveDisplayValue('97,5');
  });

  it('accepts a typed comma and reports a number', async () => {
    await render(<Harness initial={null} />);
    await userEvent.type(screen.getByLabelText('Carga'), '102,5');
    expect(onChange).toHaveBeenLastCalledWith(102.5);
    expect(screen.getByLabelText('Carga')).toHaveDisplayValue('102,5');
  });

  it('turns a dot into a comma while typing', async () => {
    await render(<Harness initial={null} />);
    await userEvent.type(screen.getByLabelText('Carga'), '102.5', { skipBlur: true });
    expect(onChange).toHaveBeenLastCalledWith(102.5);
    expect(screen.getByLabelText('Carga')).toHaveDisplayValue('102,5');
  });

  it('keeps the separator while the fraction is being typed, and drops it on blur', async () => {
    await render(<Harness initial={null} />);
    const input = screen.getByLabelText('Carga');
    await userEvent.type(input, '97,', { skipBlur: true });
    expect(input).toHaveDisplayValue('97,');
    expect(onChange).toHaveBeenLastCalledWith(97);
    await fireEvent(input, 'blur');
    expect(input).toHaveDisplayValue('97');
  });

  it('accepts only whole numbers when there are no decimal places', async () => {
    await render(<Harness initial={null} decimalPlaces={0} />);
    const input = screen.getByLabelText('Carga');
    expect(input).toHaveProp('keyboardType', 'number-pad');
    await fireEvent.changeText(input, '8,5');
    expect(onChange).not.toHaveBeenCalled();
  });

  it('reports an empty field as null, not zero', async () => {
    await render(<Harness initial={90} />);
    await userEvent.clear(screen.getByLabelText('Carga'));
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it('cannot be edited when disabled', async () => {
    await render(<Harness initial={90} disabled />);
    await userEvent.type(screen.getByLabelText('Carga'), '1');
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('Card', () => {
  it('renders its content and lets the caller adjust the layout', async () => {
    await render(
      <Card testID="card" style={{ flex: 1 }}>
        <Text>Supino reto</Text>
      </Card>,
    );
    expect(screen.getByText('Supino reto')).toBeOnTheScreen();
    expect(screen.getByTestId('card')).toHaveStyle({ flex: 1, padding: spacing['space-4'] });
  });
});

describe('Text', () => {
  afterEach(() => jest.restoreAllMocks());

  it.each(['light', 'dark'] as const)('follows the %s system theme', async (scheme) => {
    jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue(scheme);
    await render(<Text>Notas</Text>);
    expect(screen.getByText('Notas')).toHaveStyle({ color: colors[scheme].ink });
  });

  it('titles are headings for screen readers', async () => {
    await render(<Text variant="title">Treino</Text>);
    expect(screen.getByRole('heading', { name: 'Treino' })).toBeOnTheScreen();
  });

  it('metrics use tabular figures', async () => {
    await render(<Text variant="metric-md">100 × 5</Text>);
    expect(screen.getByText('100 × 5')).toHaveStyle({ fontVariant: ['tabular-nums'] });
  });
});
