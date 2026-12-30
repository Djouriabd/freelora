import { Pressable, View } from 'react-native';

import { makeStyles, spacing } from '@/theme';
import type { ThemeColors } from '@/theme/colors';

import { Icon, type IconName } from './Icon';
import { Text } from './Text';

interface Props {
  title: string;
  icon?: IconName;
  color?: keyof ThemeColors;
  action?: { label: string; onPress(): void };
}

export function SectionHeader({ title, icon, color = 'text', action }: Props) {
  const styles = useStyles();
  return (
    <View style={styles.row}>
      {icon && <Icon name={icon} size={20} color={color} />}
      <Text variant="heading" color={color} style={styles.title}>
        {title}
      </Text>
      {action && (
        <Pressable accessibilityRole="button" hitSlop={14} onPress={action.onPress}>
          <Text variant="caption" color="link">
            {action.label}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

const useStyles = makeStyles(() => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  title: { flex: 1 },
}));
