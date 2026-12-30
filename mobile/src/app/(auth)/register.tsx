import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { PrivacyModal } from '@/components/brand/PrivacyModal';
import { PrimaryButton, TextButton } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { InputField } from '@/components/ui/InputField';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { TopBar } from '@/components/ui/TopBar';
import { useAuth } from '@/contexts/AuthContext';
import { useFeedback } from '@/contexts/FeedbackContext';
import { errorMessage } from '@/services/api';
import { spacing } from '@/theme';
import { isEmail } from '@/utils/format';

const MIN_PASSWORD = 8;

export default function Register() {
  const { register } = useAuth();
  const { toast } = useFeedback();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  const errors = {
    name: name.trim() ? undefined : 'Tell us what to call you',
    email: isEmail(email) ? undefined : 'Enter a valid email address',
    password: password.length >= MIN_PASSWORD ? undefined : `Use at least ${MIN_PASSWORD} characters`,
    consent: consent ? undefined : 'We need your agreement to analyze photos',
  };
  const shown = submitted ? errors : { name: undefined, email: undefined, password: undefined, consent: undefined };

  const submit = async () => {
    setSubmitted(true);
    if (Object.values(errors).some(Boolean) || loading) return;
    setLoading(true);
    try {
      await register(name.trim(), email.trim(), password);
    } catch (error) {
      toast(errorMessage(error), 'error');
      setLoading(false);
    }
  };

  return (
    <Screen header={<TopBar title="Create account" onBack={() => router.back()} />}>
      <Text color="textMuted" center>
        A calm space to understand how you feel.
      </Text>
      <InputField
        label="Name"
        value={name}
        onChangeText={setName}
        error={shown.name}
        autoComplete="name"
        autoCapitalize="words"
      />
      <InputField
        label="Email"
        value={email}
        onChangeText={setEmail}
        error={shown.email}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
      />
      <InputField
        password
        label="Password"
        value={password}
        onChangeText={setPassword}
        error={shown.password}
        hint={`At least ${MIN_PASSWORD} characters`}
        autoCapitalize="none"
        autoComplete="new-password"
      />
      <Checkbox
        label="I agree that photos from my check-ins are sent to Freelora for emotion analysis."
        checked={consent}
        onChange={setConsent}
        error={shown.consent}
      />
      <View style={{ gap: spacing.xs }}>
        <PrimaryButton label="Create account" loading={loading} onPress={submit} />
        <TextButton label="Read the privacy notice" onPress={() => setShowPrivacy(true)} />
      </View>
      <PrivacyModal visible={showPrivacy} onClose={() => setShowPrivacy(false)} />
    </Screen>
  );
}
