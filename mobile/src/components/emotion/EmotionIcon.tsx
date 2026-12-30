import { View } from 'react-native';

import { Icon } from '@/components/ui/Icon';
import type { Emotion } from '@/services/api';
import { radius, useTheme } from '@/theme';
import { emotionMeta } from '@/utils/emotions';

export function EmotionIcon({ emotion, size = 40 }: { emotion: Emotion; size?: number }) {
  const { colors } = useTheme();
  const { icon, soft, onSoft } = emotionMeta[emotion];
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: radius.full,
        backgroundColor: colors[soft],
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Icon name={icon} size={size * 0.5} color={onSoft} />
    </View>
  );
}
