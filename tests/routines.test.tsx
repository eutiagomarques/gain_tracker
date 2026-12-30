import { act, screen, userEvent } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';
import { Alert } from 'react-native';

jest.useFakeTimers();

const user = userEvent.setup();
const press = async (name: string | RegExp, role = 'button') =>
  user.press(await screen.findByRole(role, { name }));
const type = async (label: string, text: string) =>
  user.type(await screen.findByLabelText(label), text);

const alert = jest.spyOn(Alert, 'alert');

/** Presses a button of the last system dialog. */
const answerDialog = async (label: string) => {
  const buttons = alert.mock.lastCall?.[2];
  const button = buttons?.find(({ text }) => text === label);
  if (!button) throw new Error(`The dialog has no "${label}" button`);
  await act(() => {
    button.onPress?.();
  });
};

// The tests of this file share one database, as one person using the app would.
describe('routines', () => {
  beforeEach(async () => {
    jest.spyOn(console, 'info').mockImplementation(() => undefined);
    alert.mockReset();
    await renderRouter('./src/app', { initialUrl: '/' });
  });

  it('creates a routine with exercises and sets', async () => {
    expect(await screen.findByText('Nenhuma rotina ainda')).toBeOnTheScreen();
    await press('Nova rotina');

    await press('Salvar rotina');
    expect(screen.getByText('Dê um nome à rotina.')).toBeOnTheScreen();
    expect(screen.getByText('Adicione pelo menos um exercício.')).toBeOnTheScreen();

    await type('Nome da rotina', 'Peito');
    await press('Adicionar exercício');
    await type('Buscar exercício', 'supino reto');
    await press(/^Supino reto, Peito · Barra/, 'checkbox');
    await press('Adicionar 1 exercício');

    await type('Carga da série 1 de Supino reto, em quilos', '97,5');
    await type('Repetições da série 1 de Supino reto', '5');
    await press('Adicionar série');
    expect(screen.getByLabelText('Carga da série 2 de Supino reto, em quilos')).toHaveDisplayValue(
      '97,5',
    );
    await press('Salvar rotina');

    expect(
      await screen.findByRole('button', { name: 'Peito, 1 exercício · 2 séries' }),
    ).toBeOnTheScreen();
  });

  it('opens the saved routine again with its targets', async () => {
    await press(/^Peito,/);
    expect(await screen.findByLabelText('Nome da rotina')).toHaveDisplayValue('Peito');
    expect(screen.getByLabelText('Repetições da série 2 de Supino reto')).toHaveDisplayValue('5');
  });

  it('duplicates and reorders', async () => {
    await press('Duplicar Peito');
    await press('Ordenar');
    await press('Mover Peito (cópia) para cima');
    const [first, second] = screen.getAllByRole('button', { name: /1 exercício/ });
    expect(first).toHaveAccessibleName(/^Peito \(cópia\),/);
    expect(second).toHaveAccessibleName(/^Peito,/);
    expect(screen.getByRole('button', { name: 'Mover Peito (cópia) para cima' })).toBeDisabled();
  });

  it('asks before deleting, and deletes', async () => {
    await press(/^Peito \(cópia\),/);
    await press('Excluir rotina');
    expect(screen.getByLabelText('Nome da rotina')).toBeOnTheScreen();
    await answerDialog('Excluir rotina');
    expect(await screen.findByRole('button', { name: /^Peito,/ })).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: /^Peito \(cópia\),/ })).not.toBeOnTheScreen();
  });

  it('creates a custom exercise and finds it in the list', async () => {
    await press('Exercícios');
    await press('Criar exercício');
    await type('Nome do exercício', 'supino reto');
    await press('Peito', 'radio');
    await press('Barra', 'radio');
    await press('Salvar exercício');
    expect(screen.getByText('Já existe um exercício com esse nome.')).toBeOnTheScreen();

    await user.clear(screen.getByLabelText('Nome do exercício'));
    await type('Nome do exercício', 'Landmine press');
    await press('Salvar exercício');

    await type('Buscar exercício', 'landmine');
    expect(
      await screen.findByRole('button', {
        name: 'Landmine press, Peito · Barra · Criado por você',
      }),
    ).toBeOnTheScreen();
  });
});
