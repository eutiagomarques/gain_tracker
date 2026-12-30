import Trash2 from 'lucide-react-native/icons/trash-2';
import { useState } from 'react';
import { View } from 'react-native';

import {
  Button,
  ChoiceChips,
  FieldError,
  Footer,
  Screen,
  spacing,
  Text,
  TextField,
  useDialogs,
} from '@/core/design-system';
import { equipmentTypes, muscleGroups } from '@/core/domain/exercise';
import { useTranslation } from '@/core/i18n';
import { useWrite } from '@/core/platform/platform-context';

import { saveExercise } from '../application/save-exercise';
import {
  EXERCISE_NAME_MAX_LENGTH,
  type ExerciseErrors,
  type ExerciseInput,
} from '../domain/exercise';
import { useExerciseServices } from './exercises-context';

interface ExerciseFormScreenProps {
  /** Without it, the form creates an exercise. */
  id?: string | undefined;
  onDone: () => void;
}

export function ExerciseFormScreen({ id, onDone }: ExerciseFormScreenProps) {
  const { t } = useTranslation();
  const services = useExerciseServices();
  const write = useWrite();
  const { confirmDestructive, showSaveError } = useDialogs();
  const [original] = useState(() =>
    services.exercises.list().find((exercise) => exercise.id === id && exercise.isCustom),
  );
  const [input, setInput] = useState<ExerciseInput>(
    original ?? { name: '', muscleGroup: null, equipment: null },
  );
  const [errors, setErrors] = useState<ExerciseErrors>({});

  const change = (next: Partial<ExerciseInput>) => {
    setInput({ ...input, ...next });
    setErrors({});
  };

  const handleSave = () => {
    const written = write(() => saveExercise(services, input, original?.id));
    if (!written.ok) showSaveError();
    else if (written.value.ok) onDone();
    else setErrors(written.value.error);
  };

  const handleDelete = (exerciseId: string) =>
    confirmDestructive({
      title: t('exercises.deleteTitle'),
      body: t('exercises.deleteBody', { name: original?.name }),
      action: t('exercises.delete'),
      onConfirm: () => {
        if (write(() => services.exercises.deleteCustom(exerciseId)).ok) onDone();
        else showSaveError();
      },
    });

  return (
    <Screen
      footer={
        <Footer>
          {errors.name && (
            <FieldError
              message={t(
                errors.name === 'taken' ? 'exercises.nameTaken' : 'exercises.nameRequired',
              )}
            />
          )}
          {errors.muscleGroup && <FieldError message={t('exercises.muscleGroupRequired')} />}
          {errors.equipment && <FieldError message={t('exercises.equipmentRequired')} />}
          <Button label={t('exercises.save')} onPress={handleSave} />
        </Footer>
      }
    >
      <TextField
        label={t('exercises.name')}
        placeholder={t('exercises.namePlaceholder')}
        value={input.name}
        onChangeText={(name) => change({ name })}
        maxLength={EXERCISE_NAME_MAX_LENGTH}
        invalid={errors.name !== undefined}
      />
      <View style={{ gap: spacing['space-2'] }}>
        <Text variant="heading">{t('exercises.muscleGroup')}</Text>
        <ChoiceChips
          label={t('exercises.muscleGroup')}
          value={input.muscleGroup}
          onChange={(muscleGroup) => change({ muscleGroup })}
          options={muscleGroups.map((value) => ({ value, label: t(`muscleGroups.${value}`) }))}
        />
      </View>
      <View style={{ gap: spacing['space-2'] }}>
        <Text variant="heading">{t('exercises.equipment')}</Text>
        <ChoiceChips
          label={t('exercises.equipment')}
          value={input.equipment}
          onChange={(equipment) => change({ equipment })}
          options={equipmentTypes.map((value) => ({ value, label: t(`equipmentTypes.${value}`) }))}
        />
      </View>
      {original && (
        <Button
          variant="danger"
          icon={Trash2}
          label={t('exercises.delete')}
          onPress={() => handleDelete(original.id)}
        />
      )}
    </Screen>
  );
}
