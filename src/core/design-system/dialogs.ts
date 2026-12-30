import { Alert } from 'react-native';

import { useTranslation } from '@/core/i18n';

interface Confirmation {
  title: string;
  body: string;
  /** Says what happens, never just "OK". */
  action: string;
  onConfirm: () => void;
}

/** System dialogs with the wording shared by every feature. */
export function useDialogs() {
  const { t } = useTranslation();
  return {
    confirmDestructive: ({ title, body, action, onConfirm }: Confirmation) =>
      Alert.alert(title, body, [
        { text: t('common.cancel'), style: 'cancel' },
        { text: action, style: 'destructive', onPress: onConfirm },
      ]),
    showSaveError: () => Alert.alert(t('error.saveTitle'), t('error.saveBody')),
  };
}
