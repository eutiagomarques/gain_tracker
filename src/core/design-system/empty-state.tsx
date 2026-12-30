import { Card } from './card';
import { Text } from './text';

export interface EmptyStateProps {
  title: string;
  body: string;
}

export function EmptyState({ title, body }: EmptyStateProps) {
  return (
    <Card>
      <Text variant="heading">{title}</Text>
      <Text color="ink-muted">{body}</Text>
    </Card>
  );
}
