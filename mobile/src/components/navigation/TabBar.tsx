import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { router, type Href } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/ui/Icon';
import { PressableScale } from '@/components/ui/PressableScale';
import { Text } from '@/components/ui/Text';
import { makeStyles, radius, spacing } from '@/theme';

interface Item {
  label: string;
  href: Href;
  icon: IconName;
  activeIcon: IconName;
  /** Tab routes that light this item up. Scan has none: it opens full screen. */
  routes: string[];
}

const ITEMS: Item[] = [
  { label: 'Home', href: '/home', icon: 'home-outline', activeIcon: 'home', routes: ['home'] },
  { label: 'Scan', href: '/scan', icon: 'face-man-shimmer-outline', activeIcon: 'face-man-shimmer-outline', routes: [] },
  {
    label: 'History',
    href: '/history',
    icon: 'chart-timeline-variant-shimmer',
    activeIcon: 'chart-timeline-variant-shimmer',
    routes: ['history', 'session/[id]'],
  },
  {
    label: 'Profile',
    href: '/profile',
    icon: 'account-outline',
    activeIcon: 'account',
    routes: ['profile'],
  },
];

export function TabBar({ state }: BottomTabBarProps) {
  const styles = useStyles();
  const { bottom } = useSafeAreaInsets();
  const current = state.routes[state.index]?.name ?? '';

  return (
    <View
      accessibilityRole="tablist"
      style={[styles.bar, { paddingBottom: Math.max(bottom, spacing.sm) }]}
    >
      {ITEMS.map((item) => {
        const active = item.routes.includes(current);
        const isScan = item.href === '/scan';
        const color = active || isScan ? 'link' : 'textMuted';
        return (
          <PressableScale
            key={item.label}
            haptic={isScan}
            accessibilityRole="tab"
            accessibilityLabel={isScan ? 'Scan, start an emotion check-in' : item.label}
            accessibilityState={{ selected: active }}
            onPress={() => router.navigate(item.href)}
            style={[styles.item, active && styles.active]}
          >
            <View style={isScan && styles.scan}>
              <Icon
                name={active ? item.activeIcon : item.icon}
                size={22}
                color={isScan ? 'onPrimary' : color}
              />
            </View>
            <Text variant="caption" color={color} numberOfLines={1} maxFontSizeMultiplier={1.2}>
              {item.label}
            </Text>
          </PressableScale>
        );
      })}
    </View>
  );
}

const useStyles = makeStyles(({ colors, shadow }) => ({
  bar: {
    flexDirection: 'row',
    gap: spacing.xs,
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  item: {
    flex: 1,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 2,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
  },
  active: { backgroundColor: colors.primarySoft },
  scan: {
    width: 52,
    height: 52,
    marginTop: -30,
    borderRadius: radius.full,
    borderWidth: 4,
    borderColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    ...shadow,
  },
}));
