import { render, screen, userEvent } from '@testing-library/react-native';

import { Button } from './button';

jest.useFakeTimers();

describe('Button', () => {
  it('is announced by its label and responds to a press', async () => {
    const onPress = jest.fn();
    await render(<Button label="Concluir treino" onPress={onPress} />);
    await userEvent.setup().press(screen.getByRole('button', { name: 'Concluir treino' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('ignores presses and says so when disabled', async () => {
    const onPress = jest.fn();
    await render(<Button disabled label="Concluir treino" onPress={onPress} />);
    const button = screen.getByRole('button', { name: 'Concluir treino' });
    expect(button).toBeDisabled();
    await userEvent.setup().press(button);
    expect(onPress).not.toHaveBeenCalled();
  });

  it.each([
    ['min', 48],
    ['workout', 56],
  ] as const)('has a %s touch target of %s', async (size, minHeight) => {
    await render(<Button size={size} label="Concluir" onPress={jest.fn()} />);
    expect(screen.getByRole('button')).toHaveStyle({ minHeight });
  });
});
