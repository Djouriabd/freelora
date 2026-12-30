import { View } from 'react-native';

import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Text } from '@/components/ui/Text';
import type { TimelineSegment } from '@/services/api';
import { makeStyles, spacing } from '@/theme';

import { EmotionBadge } from './EmotionBadge';

export function TimelineCard({ timeline }: { timeline: TimelineSegment[] }) {
  const styles = useStyles();
  if (timeline.length === 0) return null;
  return (
    <Card style={styles.card}>
      <SectionHeader title="Session Timeline" />
      {timeline.map(({ emotion, start, end }) => (
        <View key={`${start}-${emotion}`} accessible style={styles.row}>
          <EmotionBadge emotion={emotion} />
          <Text variant="label" color="textMuted" tabular>
            {Math.round(start)}–{Math.round(end)} s
          </Text>
        </View>
      ))}
    </Card>
  );
}

const useStyles = makeStyles(() => ({
  card: { gap: spacing.lg },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
}));
