import { useState } from 'react';
import { View } from 'react-native';

import { spacing } from '@/theme';

import { AppModal } from './AppModal';
import { DangerButton, PrimaryButton, TextButton } from './Button';
import { Text } from './Text';

export interface DialogOptions {
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel?: string;
  destructive?: boolean;
}

interface Props {
  options: DialogOptions | null;
  onSettle(confirmed: boolean): void;
}

/** Yes/no question. Open it with useFeedback().confirm(). */
export function Dialog({ options, onSettle }: Props) {
  // Keep the last content while the modal fades out.
  const [shown, setShown] = useState(options);
  if (options && options !== shown) setShown(options);

  const Confirm = shown?.destructive ? DangerButton : PrimaryButton;
  return (
    <AppModal visible={options !== null} onClose={() => onSettle(false)}>
      {shown && (
        <>
          <Text variant="title" center>
            {shown.title}
          </Text>
          <Text color="textMuted" center>
            {shown.message}
          </Text>
          <View style={{ gap: spacing.xs, marginTop: spacing.sm }}>
            <Confirm label={shown.confirmLabel} onPress={() => onSettle(true)} />
            <TextButton label={shown.cancelLabel ?? 'Cancel'} onPress={() => onSettle(false)} />
          </View>
        </>
      )}
    </AppModal>
  );
}
