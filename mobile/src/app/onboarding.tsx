import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { PrimaryButton, TextButton } from '@/components/ui/Button';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { usePreferences } from '@/contexts/PreferencesContext';
import { makeStyles, radius, spacing, useTheme } from '@/theme';
import type { ThemeColors } from '@/theme/colors';

interface Slide {
  title: string;
  body: string;
  icon: IconName;
  accents: [IconName, IconName];
  soft: keyof ThemeColors;
  onSoft: keyof ThemeColors;
}

const SLIDES: Slide[] = [
  {
    title: 'Notice how you feel',
    body: 'A short, gentle check-in helps you put a name to your emotions, one moment at a time.',
    icon: 'emoticon-happy-outline',
    accents: ['heart-outline', 'water-outline'],
    soft: 'primarySoft',
    onSoft: 'onPrimarySoft',
  },
  {
    title: 'Guidance that meets you',
    body: 'AI estimates your emotion from your face and offers kind, simple suggestions. It never diagnoses.',
    icon: 'spa-outline',
    accents: ['hand-heart-outline', 'star-four-points-outline'],
    soft: 'sageSoft',
    onSoft: 'onSageSoft',
  },
  {
    title: 'You stay in control',
    body: 'Photos are only taken while you scan. They are sent for analysis and not kept on your phone. You can delete your history anytime.',
    icon: 'lock-outline',
    accents: ['shield-check-outline', 'eye-off-outline'],
    soft: 'coralSoft',
    onSoft: 'onCoralSoft',
  },
];

export default function Onboarding() {
  const styles = useStyles();
  const { colors } = useTheme();
  const { update } = usePreferences();
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];
  const isLast = index === SLIDES.length - 1;

  const finish = () => {
    update({ onboarded: true });
    router.replace('/login');
  };

  return (
    <Screen centered>
      <Animated.View key={index} entering={FadeIn.duration(450)} style={styles.slide}>
        <View style={[styles.circle, { backgroundColor: colors[slide.soft] }]}>
          <Icon name={slide.icon} size={104} color={slide.onSoft} />
          <View style={[styles.accent, styles.accentTop]}>
            <Icon name={slide.accents[0]} size={26} color={slide.onSoft} />
          </View>
          <View style={[styles.accent, styles.accentBottom]}>
            <Icon name={slide.accents[1]} size={26} color={slide.onSoft} />
          </View>
        </View>
        <Text variant="display" center>
          {slide.title}
        </Text>
        <Text color="textMuted" center style={styles.body}>
          {slide.body}
        </Text>
      </Animated.View>

      <View accessible accessibilityLabel={`Step ${index + 1} of ${SLIDES.length}`} style={styles.dots}>
        {SLIDES.map(({ title }, i) => (
          <View key={title} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>

      <View style={styles.actions}>
        <PrimaryButton
          label={isLast ? 'Get started' : 'Next'}
          onPress={isLast ? finish : () => setIndex(index + 1)}
        />
        {isLast ? (
          <TextButton label="Back" onPress={() => setIndex(index - 1)} />
        ) : (
          <TextButton label="Skip" onPress={finish} />
        )}
      </View>
    </Screen>
  );
}

const useStyles = makeStyles(({ colors, shadow }) => ({
  slide: { alignItems: 'center', gap: spacing.md, minHeight: 440, justifyContent: 'center' },
  circle: {
    width: 232,
    height: 232,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xxl,
  },
  accent: {
    position: 'absolute',
    width: 58,
    height: 58,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    ...shadow,
  },
  accentTop: { top: 6, right: 6 },
  accentBottom: { bottom: 10, left: 2 },
  body: { maxWidth: 330 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: spacing.sm },
  dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.slate },
  dotActive: { width: 28, backgroundColor: colors.primary },
  actions: { gap: spacing.xs },
}));
