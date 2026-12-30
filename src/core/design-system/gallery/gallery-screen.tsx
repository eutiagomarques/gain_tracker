import Trash2 from 'lucide-react-native/icons/trash-2';
import { useState, type ReactNode } from 'react';
import { Appearance, View } from 'react-native';

import { useTranslation } from '@/core/i18n';

import { Button } from '../button';
import { Card } from '../card';
import { NumberField } from '../number-field';
import { Screen } from '../screen';
import { SetCheck } from '../set-check';
import { Text } from '../text';
import { useTheme } from '../theme';
import {
  colors as palette,
  radius,
  spacing,
  stroke,
  typography,
  type ColorName,
  type TextVariant,
} from '../tokens';

const themes = [
  { scheme: 'unspecified', label: 'gallery.themeSystem' },
  { scheme: 'light', label: 'gallery.themeLight' },
  { scheme: 'dark', label: 'gallery.themeDark' },
] as const;

// Object.keys devolve string[]; os objetos são literais fechados deste módulo de tokens.
// eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- ver acima
const variants = Object.keys(typography) as TextVariant[];
// eslint-disable-next-line @typescript-eslint/consistent-type-assertions -- ver acima
const colorNames = Object.keys(palette.light) as ColorName[];

/** Vitrine dos primitivos. Só existe em desenvolvimento. */
export function GalleryScreen() {
  return (
    <Screen>
      <ThemeSection />
      <ButtonsSection />
      <SetSection />
      <TypeSection />
      <ColorsSection />
    </Screen>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card>
      <Text variant="heading" role="heading">
        {title}
      </Text>
      {children}
    </Card>
  );
}

function ThemeSection() {
  const { t } = useTranslation();
  return (
    <Section title={t('gallery.theme')}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing['space-2'] }}>
        {themes.map(({ scheme, label }) => (
          <Button
            key={scheme}
            variant="secondary"
            label={t(label)}
            onPress={() => Appearance.setColorScheme(scheme)}
          />
        ))}
      </View>
    </Section>
  );
}

function ButtonsSection() {
  const { t } = useTranslation();
  return (
    <Section title={t('gallery.buttons')}>
      <Button label={t('gallery.buttonPrimary')} />
      <Button variant="secondary" label={t('gallery.buttonSecondary')} />
      <Button variant="ghost" label={t('gallery.buttonGhost')} />
      <Button variant="danger" icon={Trash2} label={t('gallery.buttonDanger')} />
      <Button label={t('gallery.buttonLoading')} loading />
      <Button label={t('gallery.buttonDisabled')} disabled />
    </Section>
  );
}

function SetSection() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [load, setLoad] = useState<number | null>(97.5);
  const [reps, setReps] = useState<number | null>(5);
  const [rpe, setRpe] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  return (
    <Section title={t('gallery.sets')}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing['space-2'],
          marginHorizontal: -spacing['space-4'],
          paddingHorizontal: spacing['space-4'],
          backgroundColor: checked ? colors['brand-soft'] : colors.surface,
        }}
      >
        <NumberField
          label={t('gallery.load')}
          value={load}
          onChangeValue={setLoad}
          decimalPlaces={2}
          style={{ flex: 2 }}
        />
        <NumberField
          label={t('gallery.reps')}
          value={reps}
          onChangeValue={setReps}
          style={{ flex: 1 }}
        />
        <NumberField
          label={t('gallery.rpe')}
          value={rpe}
          onChangeValue={setRpe}
          decimalPlaces={1}
          style={{ flex: 1 }}
        />
        <SetCheck label={t('gallery.completeSet')} checked={checked} onCheckedChange={setChecked} />
      </View>
    </Section>
  );
}

function TypeSection() {
  const { t } = useTranslation();
  return (
    <Section title={t('gallery.type')}>
      {variants.map((variant) => (
        <View key={variant}>
          <Text variant="caption" color="ink-muted">
            {variant}
          </Text>
          <Text variant={variant} role="none">
            {t(`gallery.samples.${variant}`)}
          </Text>
        </View>
      ))}
    </Section>
  );
}

function ColorsSection() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  return (
    <Section title={t('gallery.colors')}>
      {colorNames.map((name) => (
        <View
          key={name}
          style={{ flexDirection: 'row', alignItems: 'center', gap: spacing['space-3'] }}
        >
          <View
            style={{
              width: spacing.touch,
              height: spacing['space-8'],
              backgroundColor: colors[name],
              borderRadius: radius['radius-sm'],
              borderWidth: stroke.control,
              borderColor: colors.line,
            }}
          />
          <Text variant="caption">{name}</Text>
        </View>
      ))}
    </Section>
  );
}
