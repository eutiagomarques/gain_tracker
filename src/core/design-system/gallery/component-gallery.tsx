import Trash2 from 'lucide-react-native/icons/trash-2';
import { type PropsWithChildren, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTranslation } from '@/core/i18n';

import { Button } from '../button';
import { Card } from '../card';
import { stroke } from '../metrics';
import { NumberField } from '../number-field';
import { Screen } from '../screen';
import { SetCheck } from '../set-check';
import { Text, type TextVariant } from '../text';
import { type ColorName, useTheme } from '../theme';
import { palettes, radius, space, touchTarget } from '../tokens';

const VARIANTS = [
  'metricXl',
  'metricLg',
  'metricMd',
  'title',
  'heading',
  'body',
  'label',
  'caption',
] as const satisfies readonly TextVariant[];

// Object.keys returns string[]; the palette is a const object, so its keys are exactly ColorName.
const COLOR_NAMES = Object.keys(palettes.light) as ColorName[];

const noop = () => undefined;

function Section({ title, children }: PropsWithChildren<{ title: string }>) {
  return (
    <Card>
      <Text variant="heading">{title}</Text>
      {children}
    </Card>
  );
}

/** Every primitive in every state. Development only: check it in both system themes. */
export function ComponentGallery() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [load, setLoad] = useState<number | null>(97.5);
  const [reps, setReps] = useState<number | null>(5);
  const [completed, setCompleted] = useState(true);
  const [pending, setPending] = useState(false);

  return (
    <Screen>
      <Section title={t('gallery.button')}>
        <Button label={t('gallery.samples.primary')} onPress={noop} />
        <Button variant="secondary" label={t('gallery.samples.secondary')} onPress={noop} />
        <Button
          variant="destructive"
          icon={Trash2}
          label={t('gallery.samples.destructive')}
          onPress={noop}
        />
        <Button disabled label={t('gallery.samples.disabled')} onPress={noop} />
      </Section>

      <Section title={t('gallery.numberField')}>
        <View style={styles.row}>
          <NumberField
            label={t('gallery.samples.load')}
            value={load}
            onChangeValue={setLoad}
            maxFractionDigits={2}
            style={styles.cell}
          />
          <NumberField
            label={t('gallery.samples.reps')}
            value={reps}
            onChangeValue={setReps}
            style={styles.cell}
          />
          <NumberField
            disabled
            label={t('gallery.samples.disabled')}
            value={null}
            onChangeValue={noop}
            style={styles.cell}
          />
        </View>
      </Section>

      <Section title={t('gallery.setCheck')}>
        <View style={styles.row}>
          <SetCheck
            label={t('gallery.samples.completeSet', { number: 1 })}
            checked={completed}
            onCheckedChange={setCompleted}
          />
          <SetCheck
            label={t('gallery.samples.completeSet', { number: 2 })}
            checked={pending}
            onCheckedChange={setPending}
          />
          <SetCheck
            disabled
            label={t('gallery.samples.completeSet', { number: 3 })}
            checked={false}
            onCheckedChange={noop}
          />
        </View>
      </Section>

      <Section title={t('gallery.text')}>
        {VARIANTS.map((variant) => (
          <Text key={variant} variant={variant}>
            {t(`gallery.samples.${variant}`)}
          </Text>
        ))}
      </Section>

      <Section title={t('gallery.colors')}>
        {COLOR_NAMES.map((name) => (
          <View key={name} style={styles.row}>
            <View
              style={[
                styles.swatch,
                { backgroundColor: colors[name], borderColor: colors.lineStrong },
              ]}
            />
            <Text variant="caption">{name}</Text>
          </View>
        ))}
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space[3] },
  cell: { flex: 1 },
  swatch: {
    width: touchTarget.min,
    height: space[8],
    borderRadius: radius.sm,
    borderWidth: stroke.control,
  },
});
