import { useRouter } from 'expo-router';

import { ExercisesScreen } from '@/features/exercises';

export default function ExercisesRoute() {
  const router = useRouter();
  return (
    <ExercisesScreen
      onCreate={() => router.push('/exercises/form')}
      onEdit={(id) => router.push({ pathname: '/exercises/form', params: { id } })}
    />
  );
}
