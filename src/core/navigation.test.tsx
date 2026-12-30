import { screen, userEvent } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

jest.useFakeTimers();

describe('navigation', () => {
  beforeEach(() => {
    // ConsoleTelemetry is the real implementation here, so keep its output out of the report.
    jest.spyOn(console, 'info').mockImplementation(() => undefined);
  });

  it.each([
    ['Histórico', 'Nenhum treino concluído'],
    ['Evolução', 'Sem dados de evolução'],
    ['Ajustes', 'Perfil local'],
  ])('opens the %s tab', async (tab, content) => {
    await renderRouter('./src/app', { initialUrl: '/' });
    expect(await screen.findByText('Nenhuma rotina ainda')).toBeOnTheScreen();
    await userEvent.setup().press(screen.getByLabelText(new RegExp(tab)));
    expect(await screen.findByText(content)).toBeOnTheScreen();
  });

  it('opens the component gallery in development', async () => {
    await renderRouter('./src/app', { initialUrl: '/dev/components' });
    expect(await screen.findByRole('heading', { name: 'Campo numérico' })).toBeOnTheScreen();
  });
});
