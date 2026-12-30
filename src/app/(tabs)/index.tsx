import { useRouter } from 'expo-router';

import { RoutinesScreen } from '@/features/routines';

export default function WorkoutRoute() {
  const router = useRouter();
  return (
    <RoutinesScreen
      onCreate={() => router.push('/routines/editor')}
      onEdit={(id) => router.push({ pathname: '/routines/editor', params: { id } })}
      onOpenExercises={() => router.push('/exercises')}
    />
  );
}
