import { usePreventRemove } from 'expo-router';
import Trash2 from 'lucide-react-native/icons/trash-2';
import { useEffect, useState } from 'react';

import {
  Button,
  EmptyState,
  FieldError,
  Footer,
  Screen,
  TextField,
  useDialogs,
} from '@/core/design-system';
import { useTranslation } from '@/core/i18n';
import { useWrite } from '@/core/platform/platform-context';

import { saveRoutine } from '../application/routine-use-cases';
import {
  emptyRoutine,
  moveItem,
  removeExercise,
  ROUTINE_NAME_MAX_LENGTH,
  type RoutineErrors,
} from '../domain/routine';
import { RoutineExerciseCard } from './routine-exercise-card';
import { useRoutineDraft } from './routine-draft';
import { useRoutineServices } from './routines-context';

interface RoutineEditorScreenProps {
  /** Without it, the editor creates a routine. */
  id?: string | undefined;
  onAddExercises: () => void;
  onDone: () => void;
}

export function RoutineEditorScreen({ id, onAddExercises, onDone }: RoutineEditorScreenProps) {
  const { t } = useTranslation();
  const services = useRoutineServices();
  const write = useWrite();
  const { confirmDestructive, showSaveError } = useDialogs();
  const { draft, changed, start, edit, settle, clear } = useRoutineDraft();
  const [errors, setErrors] = useState<RoutineErrors>({});
  const [original] = useState(() =>
    id === undefined ? emptyRoutine(services.newId) : services.routines.find(id),
  );

  useEffect(() => {
    if (original) start(original);
    return clear;
  }, [original, start, clear]);

  const allowLeaving = usePreventRemove(changed, ({ repeat }) =>
    confirmDestructive({
      title: t('routines.discardTitle'),
      body: t('routines.discardBody'),
      action: t('routines.discard'),
      onConfirm: () => {
        settle();
        repeat();
      },
    }),
  );

  if (!original) {
    return (
      <Screen>
        <EmptyState title={t('routines.missingTitle')} body={t('routines.missingBody')} />
      </Screen>
    );
  }
  if (!draft) return null;

  const change: typeof edit = (update) => {
    setErrors({});
    edit(update);
  };

  const leave = () => {
    settle();
    allowLeaving();
    onDone();
  };

  const handleSave = () => {
    const written = write(() => saveRoutine(services, draft));
    if (!written.ok) showSaveError();
    else if (written.value.ok) leave();
    else setErrors(written.value.error);
  };

  const handleDelete = () =>
    confirmDestructive({
      title: t('routines.deleteTitle'),
      body: t('routines.deleteBody', { name: original.name }),
      action: t('routines.delete'),
      onConfirm: () => {
        if (write(() => services.routines.delete(original.id)).ok) leave();
        else showSaveError();
      },
    });

  return (
    <Screen
      footer={
        <Footer>
          {errors.name && <FieldError message={t('routines.nameRequired')} />}
          {errors.exercises && <FieldError message={t('routines.exercisesRequired')} />}
          <Button label={t('routines.save')} onPress={handleSave} />
        </Footer>
      }
    >
      <TextField
        label={t('routines.name')}
        placeholder={t('routines.namePlaceholder')}
        value={draft.name}
        onChangeText={(name) => change((routine) => ({ ...routine, name }))}
        maxLength={ROUTINE_NAME_MAX_LENGTH}
        invalid={errors.name !== undefined}
      />
      {draft.exercises.map((item, index) => (
        <RoutineExerciseCard
          key={item.id}
          item={item}
          isFirst={index === 0}
          isLast={index === draft.exercises.length - 1}
          onMove={(direction) =>
            change((routine) => ({
              ...routine,
              exercises: moveItem(routine.exercises, item.id, direction),
            }))
          }
          onRemove={() => change((routine) => removeExercise(routine, item.id))}
          onChange={change}
        />
      ))}
      <Button variant="secondary" label={t('routines.addExercise')} onPress={onAddExercises} />
      {id !== undefined && (
        <Button
          variant="danger"
          icon={Trash2}
          label={t('routines.delete')}
          onPress={handleDelete}
        />
      )}
    </Screen>
  );
}
