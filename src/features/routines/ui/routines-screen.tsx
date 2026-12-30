import { useState } from 'react';
import { View } from 'react-native';

import { Button, EmptyState, Screen, spacing, Text, useDialogs } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';
import { useWrite } from '@/core/platform/platform-context';

import { duplicateRoutine, moveRoutine } from '../application/routine-use-cases';
import { RoutineCard } from './routine-card';
import { useRoutineServices, useRoutineSummaries } from './routines-context';

interface RoutinesScreenProps {
  onCreate: () => void;
  onEdit: (id: string) => void;
  onOpenExercises: () => void;
}

export function RoutinesScreen({ onCreate, onEdit, onOpenExercises }: RoutinesScreenProps) {
  const { t } = useTranslation();
  const services = useRoutineServices();
  const routines = useRoutineSummaries();
  const write = useWrite();
  const { showSaveError } = useDialogs();
  const [reordering, setReordering] = useState(false);

  const save = (action: () => void) => {
    if (!write(action).ok) showSaveError();
  };
  const canReorder = routines !== null && routines.length > 1;
  const showOrder = reordering && canReorder;

  return (
    <Screen title={t('tabs.workout')}>
      <View style={{ gap: spacing['space-3'] }}>
        <Button label={t('routines.create')} onPress={onCreate} />
        <Button variant="secondary" label={t('exercises.title')} onPress={onOpenExercises} />
      </View>
      {routines?.length === 0 && (
        <EmptyState title={t('routines.emptyTitle')} body={t('routines.emptyBody')} />
      )}
      {routines !== null && routines.length > 0 && (
        <View style={{ gap: spacing['space-3'] }}>
          <View
            style={{
              minHeight: spacing.touch,
              flexDirection: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Text variant="heading">{t('routines.title')}</Text>
            {canReorder && (
              <Button
                variant="ghost"
                label={t(showOrder ? 'routines.reorderDone' : 'routines.reorder')}
                onPress={() => setReordering(!showOrder)}
              />
            )}
          </View>
          {routines.map((routine, index) => (
            <RoutineCard
              key={routine.id}
              routine={routine}
              onEdit={() => onEdit(routine.id)}
              onDuplicate={() =>
                save(() => duplicateRoutine(services, routine.id, t('routines.copySuffix')))
              }
              order={
                showOrder
                  ? {
                      isFirst: index === 0,
                      isLast: index === routines.length - 1,
                      onMove: (direction) =>
                        save(() => moveRoutine(services, routine.id, direction)),
                    }
                  : null
              }
            />
          ))}
        </View>
      )}
    </Screen>
  );
}
