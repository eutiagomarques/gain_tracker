import { render, screen } from '@testing-library/react-native';

import { Card } from './card';
import { Text } from './text';

it('Card renders its content and lets the caller adjust the layout', async () => {
  await render(
    <Card testID="card" style={{ flex: 1 }}>
      <Text>Supino reto</Text>
    </Card>,
  );
  expect(screen.getByText('Supino reto')).toBeOnTheScreen();
  expect(screen.getByTestId('card')).toHaveStyle({ flex: 1, padding: 16 });
});
