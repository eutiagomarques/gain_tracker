import { render, screen } from '@testing-library/react-native';
import * as ReactNative from 'react-native';

import { Text } from './text';
import { palettes } from './tokens';

describe('Text', () => {
  afterEach(() => jest.restoreAllMocks());

  it('exposes titles as headings', async () => {
    await render(<Text variant="title">Treino</Text>);
    expect(screen.getByRole('heading', { name: 'Treino' })).toBeOnTheScreen();
  });

  it('uses tabular figures for metrics and on request', async () => {
    await render(
      <>
        <Text variant="metricMd">100</Text>
        <Text tabular>1:24</Text>
        <Text>Notas</Text>
      </>,
    );
    expect(screen.getByText('100')).toHaveStyle({ fontVariant: ['tabular-nums'] });
    expect(screen.getByText('1:24')).toHaveStyle({ fontVariant: ['tabular-nums'] });
    expect(screen.getByText('Notas')).not.toHaveStyle({ fontVariant: ['tabular-nums'] });
  });

  it.each(['light', 'dark'] as const)('follows the %s system theme', async (scheme) => {
    jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue(scheme);
    await render(<Text>Notas</Text>);
    expect(screen.getByText('Notas')).toHaveStyle({ color: palettes[scheme].ink });
  });
});
