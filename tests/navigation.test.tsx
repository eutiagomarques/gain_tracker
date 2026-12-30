import { screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

jest.useFakeTimers();

describe('navigation', () => {
  beforeEach(() => {
    // ConsoleTelemetry is the real implementation here, so keep its output out of the report.
    jest.spyOn(console, 'info').mockImplementation(() => undefined);
  });

  afterEach(() => jest.restoreAllMocks());

  // The system draws the tab bar, so Jest cannot press it. This covers routes and content.
  it.each([
    ['/', 'Nenhuma rotina ainda'],
    ['/history', 'Nenhum treino registrado'],
    ['/progress', 'Sem dados para comparar'],
    ['/settings', 'Perfil local'],
    ['/exercises', 'Agachamento búlgaro'],
    ['/exercises/form', 'Salvar exercício'],
    ['/routines/editor', 'Salvar rotina'],
    ['/routines/editor?id=missing', 'Rotina não encontrada'],
  ])('shows the screen at %s', async (initialUrl, content) => {
    await renderRouter('./src/app', { initialUrl });
    expect(await screen.findByText(content)).toBeOnTheScreen();
    expect(screen).toHavePathname(initialUrl.split('?')[0] ?? '');
  });

  it('opens the component gallery in development', async () => {
    await renderRouter('./src/app', { initialUrl: '/gallery' });
    expect(await screen.findByRole('heading', { name: 'Tipografia' })).toBeOnTheScreen();
    expect(screen).toHavePathname('/gallery');
  });

  it('reports the app start', async () => {
    await renderRouter('./src/app', { initialUrl: '/' });
    await screen.findByText('Nenhuma rotina ainda');
    expect(console.info).toHaveBeenCalledWith('[telemetry] event', { name: 'app_opened' });
  });
});
