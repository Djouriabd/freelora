import type { ReactNode } from 'react';
import { View } from 'react-native';

import { makeStyles, spacing } from '@/theme';

import { IconButton } from './IconButton';
import { Text } from './Text';

interface Props {
  title: string;
  onBack?(): void;
  right?: ReactNode;
}

export function TopBar({ title, onBack, right }: Props) {
  const styles = useStyles();
  return (
    <View style={styles.row}>
      {onBack && <IconButton icon="arrow-left" label="Go back" onPress={onBack} />}
      <Text variant="heading" center style={styles.title}>
        {title}
      </Text>
      {right ?? (onBack && <View style={styles.spacer} />)}
    </View>
  );
}

const useStyles = makeStyles(() => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: 48 },
  title: { flex: 1 },
  spacer: { width: 48 },
}));
