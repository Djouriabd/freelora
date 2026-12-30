import { AppModal } from '@/components/ui/AppModal';
import { PrimaryButton } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';

const POINTS = [
  'Photos are taken only while a check-in is running, about one per second.',
  'Each photo is sent to the Freelora server, where the emotion is estimated.',
  'Photos are deleted from your phone right after they are sent.',
  'Your session results are saved to your account so you can look back at them.',
  'You can delete your history or your whole account from Profile.',
];

// Before release, add how long the server keeps photos and results, and have
// this text reviewed together with the full privacy policy.
export function PrivacyModal({ visible, onClose }: { visible: boolean; onClose(): void }) {
  return (
    <AppModal visible={visible} onClose={onClose}>
      <Text variant="title">Your photos and privacy</Text>
      {POINTS.map((point) => (
        <Text key={point}>• {point}</Text>
      ))}
      <Text color="textMuted">
        Freelora offers emotional guidance. It is not a medical service and does not diagnose.
      </Text>
      <PrimaryButton label="Got it" onPress={onClose} />
    </AppModal>
  );
}
