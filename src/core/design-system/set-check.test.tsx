import { render, screen, userEvent } from '@testing-library/react-native';
import * as Haptics from 'expo-haptics';

import { SetCheck } from './set-check';

jest.mock('expo-haptics', () => ({
  ImpactFeedbackStyle: { Light: 'light' },
  impactAsync: jest.fn(() => Promise.reject(new Error('No haptic engine'))),
}));
jest.useFakeTimers();

const setup = async (props: { checked: boolean; disabled?: boolean }) => {
  const onCheckedChange = jest.fn();
  await render(<SetCheck label="Concluir série 3" onCheckedChange={onCheckedChange} {...props} />);
  const checkbox = screen.getByRole('checkbox', { name: 'Concluir série 3' });
  return { onCheckedChange, checkbox };
};

describe('SetCheck', () => {
  beforeEach(() => jest.mocked(Haptics.impactAsync).mockClear());

  it('completes the set with haptic feedback, even when the device rejects it', async () => {
    const { checkbox, onCheckedChange } = await setup({ checked: false });
    expect(checkbox).not.toBeChecked();
    await userEvent.setup().press(checkbox);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(Haptics.impactAsync).toHaveBeenCalledTimes(1);
  });

  it('undoes a completed set without haptic feedback', async () => {
    const { checkbox, onCheckedChange } = await setup({ checked: true });
    expect(checkbox).toBeChecked();
    await userEvent.setup().press(checkbox);
    expect(onCheckedChange).toHaveBeenCalledWith(false);
    expect(Haptics.impactAsync).not.toHaveBeenCalled();
  });

  it('does nothing when disabled', async () => {
    const { checkbox, onCheckedChange } = await setup({ checked: false, disabled: true });
    expect(checkbox).toBeDisabled();
    await userEvent.setup().press(checkbox);
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it('has the workout touch target', async () => {
    const { checkbox } = await setup({ checked: false });
    expect(checkbox).toHaveStyle({ width: 56, height: 56 });
  });
});
