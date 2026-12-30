import { render, screen, userEvent } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { LocalAuthGateway } from '@/core/platform/local/local-auth-gateway';
import { PlatformContext } from '@/core/platform/platform-context';

import { SettingsScreen } from './settings-screen';

jest.useFakeTimers();

const services = {
  auth: new LocalAuthGateway(),
  telemetry: { track: jest.fn(), recordError: jest.fn(), startTrace: jest.fn() },
};

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, right: 0, bottom: 34, left: 0 },
};

const setup = (onOpenGallery?: () => void) =>
  render(
    <SafeAreaProvider initialMetrics={initialMetrics}>
      <PlatformContext value={services}>
        <SettingsScreen version="0.1.0" onOpenGallery={onOpenGallery} />
      </PlatformContext>
    </SafeAreaProvider>,
  );

describe('SettingsScreen', () => {
  it('shows the local profile and the version, without the gallery', async () => {
    await setup();
    expect(await screen.findByRole('heading', { name: 'Perfil local' })).toBeOnTheScreen();
    expect(screen.getByText('Versão 0.1.0')).toBeOnTheScreen();
    expect(screen.queryByRole('button')).not.toBeOnTheScreen();
  });

  it('opens the component gallery when it is available', async () => {
    const onOpenGallery = jest.fn();
    await setup(onOpenGallery);
    await userEvent.setup().press(screen.getByRole('button', { name: 'Galeria de componentes' }));
    expect(onOpenGallery).toHaveBeenCalledTimes(1);
  });
});
