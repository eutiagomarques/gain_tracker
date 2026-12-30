import { render, screen, userEvent } from '@testing-library/react-native';
import * as Haptics from 'expo-haptics';
import Trash2 from 'lucide-react-native/icons/trash-2';
import { useState } from 'react';

import { Button } from './button';
import { NumberField, type NumberFieldProps } from './number-field';
import { SetCheck } from './set-check';
import { Text } from './text';
import { spacing } from './tokens';

jest.useFakeTimers();

describe('Button', () => {
  it('é um botão com nome e responde ao toque', async () => {
    const onPress = jest.fn();
    await render(<Button label="Concluir treino" onPress={onPress} />);
    await userEvent.press(screen.getByRole('button', { name: 'Concluir treino' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it.each([{ disabled: true }, { loading: true }])('não dispara com %p', async (state) => {
    const onPress = jest.fn();
    await render(<Button label="Concluir treino" onPress={onPress} {...state} />);
    const button = screen.getByRole('button', { name: 'Concluir treino' });
    await userEvent.press(button);
    expect(button).toBeDisabled();
    expect(onPress).not.toHaveBeenCalled();
  });

  it('avisa que está ocupado enquanto carrega', async () => {
    await render(<Button label="Salvando" loading />);
    expect(screen.getByRole('button', { name: 'Salvando' })).toBeBusy();
  });

  it('tem alvo de 48 px, e de 56 px durante o treino', async () => {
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

  it('conclui e desfaz com um toque, com resposta tátil só ao concluir', async () => {
    await render(<Harness />);
    const check = () => screen.getByRole('checkbox', { name: 'Concluir série 4' });
    expect(check()).not.toBeChecked();

    await userEvent.press(check());
    expect(check()).toBeChecked();

    await userEvent.press(check());
    expect(check()).not.toBeChecked();
    expect(Haptics.impactAsync).toHaveBeenCalledTimes(1);
  });

  it('tem alvo de 56 px', async () => {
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

  it('mostra o valor com vírgula', async () => {
    await render(<Harness initial={97.5} />);
    expect(screen.getByLabelText('Carga')).toHaveDisplayValue('97,5');
  });

  it('aceita vírgula na digitação e entrega número', async () => {
    await render(<Harness initial={null} />);
    await userEvent.type(screen.getByLabelText('Carga'), '102,5');
    expect(onChange).toHaveBeenLastCalledWith(102.5);
    expect(screen.getByLabelText('Carga')).toHaveDisplayValue('102,5');
  });

  it('troca o ponto por vírgula enquanto se digita', async () => {
    await render(<Harness initial={null} />);
    await userEvent.type(screen.getByLabelText('Carga'), '102.5', { skipBlur: true });
    expect(onChange).toHaveBeenLastCalledWith(102.5);
    expect(screen.getByLabelText('Carga')).toHaveDisplayValue('102,5');
  });

  it('entrega null quando é apagado', async () => {
    await render(<Harness initial={90} />);
    await userEvent.clear(screen.getByLabelText('Carga'));
    expect(onChange).toHaveBeenLastCalledWith(null);
  });

  it('não deixa digitar quando está desativado', async () => {
    await render(<Harness initial={90} disabled />);
    await userEvent.type(screen.getByLabelText('Carga'), '1');
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('Text', () => {
  it('títulos são cabeçalhos para o leitor de tela', async () => {
    await render(<Text variant="title">Treino</Text>);
    expect(screen.getByRole('heading', { name: 'Treino' })).toBeOnTheScreen();
  });

  it('métricas usam algarismos tabulares', async () => {
    await render(<Text variant="metric-md">100 × 5</Text>);
    expect(screen.getByText('100 × 5')).toHaveStyle({ fontVariant: ['tabular-nums'] });
  });
});
