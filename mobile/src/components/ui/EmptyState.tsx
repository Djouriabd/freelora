import { View } from 'react-native';

import { makeStyles, radius, spacing } from '@/theme';

import { PrimaryButton } from './Button';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

interface Props {
  icon: IconName;
  title: string;
  message: string;
  action?: { label: string; onPress(): void };
}

export function EmptyState({ icon, title, message, action }: Props) {
  const styles = useStyles();
  return (
    <View style={styles.wrapper}>
      <View style={styles.circle}>
        <Icon name={icon} size={36} color="onSageSoft" />
      </View>
      <Text variant="title" center>
        {title}
      </Text>
      <Text color="textMuted" center>
        {message}
      </Text>
      {action && (
        <View style={styles.action}>
          <PrimaryButton label={action.label} onPress={action.onPress} />
        </View>
      )}
    </View>
  );
}

const useStyles = makeStyles(({ colors }) => ({
  wrapper: { alignItems: 'center', gap: spacing.sm, padding: spacing.xxl },
  circle: {
    width: 88,
    height: 88,
    borderRadius: radius.full,
    backgroundColor: colors.sageSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  action: { alignSelf: 'stretch', marginTop: spacing.lg },
}));
