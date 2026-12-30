import { View } from 'react-native';

import { Text } from '@/components/ui/Text';
import type { Emotion } from '@/services/api';
import { makeStyles, spacing } from '@/theme';
import { emotionMeta } from '@/utils/emotions';

import { EmotionIcon } from './EmotionIcon';

/** Emotion icon with its name, used in timeline rows. */
export function EmotionBadge({ emotion }: { emotion: Emotion }) {
  const styles = useStyles();
  return (
    <View style={styles.row}>
      <EmotionIcon emotion={emotion} />
      <Text variant="heading" style={styles.label}>
        {emotionMeta[emotion].label}
      </Text>
    </View>
  );
}

const useStyles = makeStyles(() => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, flex: 1 },
  label: { flexShrink: 1 },
}));
