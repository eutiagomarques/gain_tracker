import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

import { useTranslation } from '@/core/i18n';
import { ExerciseFormScreen } from '@/features/exercises';

export default function ExerciseFormRoute() {
  const router = useRouter();
  const { t } = useTranslation();
  const { id } = useLocalSearchParams<{ id?: string }>();
  return (
    <>
      <Stack.Screen
        options={{ title: t(id === undefined ? 'exercises.create' : 'exercises.edit') }}
      />
      <ExerciseFormScreen id={id} onDone={() => router.back()} />
    </>
  );
}
