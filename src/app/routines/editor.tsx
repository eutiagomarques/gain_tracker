import { Stack, useLocalSearchParams, useRouter } from 'expo-router';

import { useTranslation } from '@/core/i18n';
import { RoutineEditorScreen } from '@/features/routines';

export default function RoutineEditorRoute() {
  const router = useRouter();
  const { t } = useTranslation();
  const { id } = useLocalSearchParams<{ id?: string }>();
  return (
    <>
      <Stack.Screen
        options={{ title: t(id === undefined ? 'routines.create' : 'routines.edit') }}
      />
      <RoutineEditorScreen
        id={id}
        onAddExercises={() => router.push('/routines/add-exercises')}
        onDone={() => router.back()}
      />
    </>
  );
}
