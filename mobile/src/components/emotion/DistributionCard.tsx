import { View } from 'react-native';

import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Text } from '@/components/ui/Text';
import type { DistributionItem } from '@/services/api';
import { makeStyles, radius, spacing, useTheme } from '@/theme';
import { emotionMeta } from '@/utils/emotions';
import { formatPercent } from '@/utils/format';

/** How much of the session each emotion was present. */
export function DistributionCard({ distribution }: { distribution: DistributionItem[] }) {
  const styles = useStyles();
  const { colors } = useTheme();
  if (distribution.length === 0) return null;
  return (
    <Card style={styles.card}>
      <SectionHeader title="Emotion Distribution" />
      {distribution.map(({ emotion, share }) => {
        const { label, bar } = emotionMeta[emotion];
        return (
          <View key={emotion} accessible style={styles.item}>
            <View style={styles.row}>
              <Text variant="label">{label}</Text>
              <Text variant="label" tabular>
                {formatPercent(share)}
              </Text>
            </View>
            <View style={styles.track}>
              <View
                style={[
                  styles.bar,
                  { width: `${share * 100}%`, backgroundColor: colors[bar] },
                ]}
              />
            </View>
          </View>
        );
      })}
    </Card>
  );
}

const useStyles = makeStyles(({ colors }) => ({
  card: { gap: spacing.lg },
  item: { gap: 6 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  track: { height: 12, borderRadius: radius.full, backgroundColor: colors.track, overflow: 'hidden' },
  bar: { height: '100%', minWidth: 12, borderRadius: radius.full },
}));
