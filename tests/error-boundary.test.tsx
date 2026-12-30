import { render, screen, userEvent } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ErrorBoundary } from '@/app/_layout';

jest.useFakeTimers();

it('records the error and lets the user try again', async () => {
  const recorded = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  const error = new Error('boom');
  const retry = jest.fn(() => Promise.resolve());

  await render(
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 390, height: 844 },
        insets: { top: 47, right: 0, bottom: 34, left: 0 },
      }}
    >
      <ErrorBoundary error={error} retry={retry} />
    </SafeAreaProvider>,
  );
  await userEvent.press(screen.getByRole('button', { name: 'Tentar de novo' }));

  expect(retry).toHaveBeenCalledTimes(1);
  expect(recorded).toHaveBeenCalledWith('[telemetry] error', error, { source: 'error_boundary' });
});
