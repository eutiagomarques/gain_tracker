import { useRouter } from 'expo-router';

import { AddExercisesScreen } from '@/features/routines';

export default function AddExercisesRoute() {
  const router = useRouter();
  return (
    <AddExercisesScreen
      onCreateExercise={() => router.push('/exercises/form')}
      onDone={() => router.back()}
    />
  );
}
