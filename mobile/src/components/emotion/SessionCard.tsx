import { View } from 'react-native';

import { Icon } from '@/components/ui/Icon';
import { PressableScale } from '@/components/ui/PressableScale';
import { Text } from '@/components/ui/Text';
import type { Session } from '@/services/api';
import { makeStyles, radius, spacing } from '@/theme';
import { emotionMeta, trendMeta } from '@/utils/emotions';
import { formatSessionDate } from '@/utils/format';

import { EmotionIcon } from './EmotionIcon';
import { TrendPill } from './TrendPill';

/** Tappable summary of one past check-in. */
export function SessionCard({ session, onPress }: { session: Session; onPress(): void }) {
  const styles = useStyles();
  const { label } = emotionMeta[session.emotion];
  const when = formatSessionDate(session.createdAt);
  return (
    <PressableScale
      accessibilityLabel={`${label}, ${trendMeta[session.trend].label}, ${when}. Open summary`}
      onPress={onPress}
      style={styles.card}
    >
      <EmotionIcon emotion={session.emotion} size={48} />
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text variant="heading">{label}</Text>
          <TrendPill trend={session.trend} />
        </View>
        <Text variant="caption" color="textMuted">
          {when} • {session.durationSeconds}s session
        </Text>
      </View>
      <Icon name="chevron-right" color="textMuted" />
    </PressableScale>
  );
}

const useStyles = makeStyles(({ colors, shadow }) => ({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.xl,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    ...shadow,
  },
  body: { flex: 1, gap: spacing.xs },
  titleRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: spacing.sm },
}));
