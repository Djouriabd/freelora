import type { PropsWithChildren, ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  ScrollView,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { makeStyles, spacing } from '@/theme';

interface Props {
  /** Stays visible above the scrolling content. */
  header?: ReactNode;
  /** Set to false for screens that fit exactly, such as the camera. */
  scroll?: boolean;
  /** Tab screens already have the tab bar covering the bottom inset. */
  inTabs?: boolean;
  centered?: boolean;
  onRefresh?(): void;
  refreshing?: boolean;
}

/** Page shell: background shapes, safe areas, side padding and scrolling. */
export function Screen({
  header,
  scroll = true,
  inTabs = false,
  centered = false,
  onRefresh,
  refreshing = false,
  children,
}: PropsWithChildren<Props>) {
  const styles = useStyles();
  const insets = useSafeAreaInsets();
  const bottom = (inTabs ? 0 : insets.bottom) + spacing.xxl;

  return (
    <View style={styles.root}>
      <View style={[styles.blob, styles.blobTop]} />
      <View style={[styles.blob, styles.blobBottom]} />
      <View style={[styles.column, { paddingTop: insets.top + spacing.md }]}>
        {header && <View style={styles.header}>{header}</View>}
        {scroll ? (
          <KeyboardAvoidingView
            style={styles.fill}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          >
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              refreshControl={
                onRefresh && <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
              contentContainerStyle={[
                styles.content,
                centered && styles.centered,
                { paddingBottom: bottom },
              ]}
            >
              {children}
            </ScrollView>
          </KeyboardAvoidingView>
        ) : (
          <View style={[styles.content, styles.fill, { paddingBottom: bottom }]}>{children}</View>
        )}
      </View>
    </View>
  );
}

const useStyles = makeStyles(({ colors }) => ({
  root: { flex: 1, backgroundColor: colors.background, overflow: 'hidden' },
  fill: { flex: 1 },
  column: { flex: 1, width: '100%', maxWidth: 560, alignSelf: 'center' },
  header: { paddingHorizontal: spacing.xl, paddingBottom: spacing.md },
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.xs, gap: spacing.xl },
  centered: { flexGrow: 1, justifyContent: 'center' },
  blob: { position: 'absolute', width: 260, height: 260, borderRadius: 130, opacity: 0.6 },
  blobTop: { top: -70, right: -70, backgroundColor: colors.primarySoft },
  blobBottom: { bottom: 40, left: -130, backgroundColor: colors.sageSoft },
}));
