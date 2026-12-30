import { Card } from './card';
import { Text } from './text';

interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <Card>
      <Text variant="heading">{title}</Text>
      <Text color="inkMuted">{description}</Text>
    </Card>
  );
}
