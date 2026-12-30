import { router } from 'expo-router';
import { useState } from 'react';

import { DemoNotice } from '@/components/brand/DemoNotice';
import { PrimaryButton } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { InputField } from '@/components/ui/InputField';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { TopBar } from '@/components/ui/TopBar';
import { useFeedback } from '@/contexts/FeedbackContext';
import { api, errorMessage } from '@/services/api';
import { isEmail } from '@/utils/format';

export default function ForgotPassword() {
  const { toast } = useFeedback();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const error = isEmail(email) ? undefined : 'Enter a valid email address';

  const submit = async () => {
    setSubmitted(true);
    if (error || loading) return;
    setLoading(true);
    try {
      await api.requestPasswordReset(email.trim());
      setSent(true);
    } catch (cause) {
      toast(errorMessage(cause), 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen header={<TopBar title="Reset password" onBack={() => router.back()} />}>
      <DemoNotice />
      {sent ? (
        <EmptyState
          icon="email-outline"
          title="Check your inbox"
          message="If an account uses that email, a reset link is on its way."
          action={{ label: 'Back to log in', onPress: () => router.back() }}
        />
      ) : (
        <>
          <Text color="textMuted">
            It happens to everyone. Enter your email and we will send you a reset link.
          </Text>
          <InputField
            label="Email"
            value={email}
            onChangeText={setEmail}
            error={submitted ? error : undefined}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            returnKeyType="send"
            onSubmitEditing={submit}
          />
          <PrimaryButton label="Send reset link" loading={loading} onPress={submit} />
        </>
      )}
    </Screen>
  );
}
