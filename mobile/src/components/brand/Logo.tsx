import { View } from 'react-native';

import { Icon } from '@/components/ui/Icon';
import { makeStyles, radius } from '@/theme';

export const TAGLINE = 'Your Emotion, Your Guide';

export function Logo({ size = 44 }: { size?: number }) {
  const styles = useStyles();
  return (
    <View style={[styles.circle, { width: size, height: size }]}>
      <Icon name="spa-outline" size={size * 0.52} color="onSageSoft" />
    </View>
  );
}

const useStyles = makeStyles(({ colors }) => ({
  circle: {
    borderRadius: radius.full,
    backgroundColor: colors.sageSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
}));
