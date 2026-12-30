import { View } from 'react-native';

import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Text } from '@/components/ui/Text';
import { makeStyles, radius, spacing } from '@/theme';

export function AdviceCard({ title, advice }: { title: string; advice: string[] }) {
  const styles = useStyles();
  if (advice.length === 0) return null;
  return (
    <Card tone="sage" style={styles.card}>
      <SectionHeader title={title} icon="hand-heart-outline" color="onSageSoft" />
      {advice.map((line) => (
        <View key={line} style={styles.item}>
          <Icon name="spa-outline" size={20} color="onSageSoft" />
          <Text style={styles.text}>{line}</Text>
        </View>
      ))}
    </Card>
  );
}

const useStyles = makeStyles(({ colors }) => ({
  card: { gap: spacing.md },
  item: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.card,
  },
  text: { flex: 1 },
}));
