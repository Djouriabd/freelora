import { View, type ViewProps } from 'react-native';

import { makeStyles, radius, spacing } from '@/theme';

interface Props extends ViewProps {
  tone?: 'plain' | 'blue' | 'sage';
}

export function Card({ tone = 'plain', style, ...rest }: Props) {
  const styles = useStyles();
  return <View style={[styles.card, styles[tone], style]} {...rest} />;
}

const useStyles = makeStyles(({ colors, shadow }) => ({
  card: { borderRadius: radius.lg, padding: spacing.xxl, ...shadow },
  plain: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  blue: { backgroundColor: colors.primarySoft },
  sage: { backgroundColor: colors.sageSoft },
}));
