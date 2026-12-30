import ArrowDown from 'lucide-react-native/icons/arrow-down';
import ArrowUp from 'lucide-react-native/icons/arrow-up';

import { IconButton } from '@/core/design-system';
import { useTranslation } from '@/core/i18n';

import type { Direction } from '../domain/routine';

export interface MoveButtonsProps {
  /** What moves, for screen readers. */
  name: string;
  isFirst: boolean;
  isLast: boolean;
  onMove: (direction: Direction) => void;
}

/** Buttons instead of dragging: they work with one hand and with a screen reader. */
export function MoveButtons({ name, isFirst, isLast, onMove }: MoveButtonsProps) {
  const { t } = useTranslation();
  return (
    <>
      <IconButton
        icon={ArrowUp}
        label={t('routines.moveUp', { name })}
        disabled={isFirst}
        onPress={() => onMove('up')}
      />
      <IconButton
        icon={ArrowDown}
        label={t('routines.moveDown', { name })}
        disabled={isLast}
        onPress={() => onMove('down')}
      />
    </>
  );
}
