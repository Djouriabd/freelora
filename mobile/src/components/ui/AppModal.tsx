import type { PropsWithChildren } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { makeStyles, radius, spacing } from '@/theme';

interface Props {
  visible: boolean;
  onClose(): void;
}

/** Centred card over a dimmed background. Tap outside or go back to close. */
export function AppModal({ visible, onClose, children }: PropsWithChildren<Props>) {
  const styles = useStyles();
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          style={StyleSheet.absoluteFill}
          onPress={onClose}
        />
        <View accessibilityViewIsModal style={styles.card}>
          <ScrollView contentContainerStyle={styles.content} bounces={false}>
            {children}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const useStyles = makeStyles(({ colors, shadow }) => ({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xxl,
    backgroundColor: colors.overlay,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '85%',
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    ...shadow,
  },
  content: { padding: spacing.xxl, gap: spacing.md },
}));
