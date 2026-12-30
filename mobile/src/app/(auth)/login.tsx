import { router } from 'expo-router';
import { useRef, useState, type ComponentRef } from 'react';
import { TextInput, View } from 'react-native';

import { DemoNotice } from '@/components/brand/DemoNotice';
import { Logo } from '@/components/brand/Logo';
import { PrimaryButton, SecondaryButton, TextButton } from '@/components/ui/Button';
import { InputField } from '@/components/ui/InputField';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { useAuth } from '@/contexts/AuthContext';
import { useFeedback } from '@/contexts/FeedbackContext';
import { errorMessage } from '@/services/api';
import { spacing } from '@/theme';
import { isEmail } from '@/utils/format';

export default function Login() {
  const { login } = useAuth();
  const { toast } = useFeedback();
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const emailError = isEmail(email) ? undefined : 'Enter your email address';
  const passwordError = password ? undefined : 'Enter your password';

  const submit = async () => {
    setSubmitted(true);
    if (emailError || passwordError || loading) return;
    setLoading(true);
    try {
      await login(email.trim(), password);
    } catch (error) {
      toast(errorMessage(error), 'error');
      setLoading(false);
    }
  };

  return (
    <Screen centered>
      <View style={{ alignItems: 'center', gap: spacing.sm }}>
        <Logo size={72} />
        <Text variant="display" center>
          Welcome back
        </Text>
        <Text color="textMuted" center>
          {"We're glad you're here."}
        </Text>
        <DemoNotice />
      </View>
      <InputField
        label="Email"
        value={email}
        onChangeText={setEmail}
        error={submitted ? emailError : undefined}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
        returnKeyType="next"
        onSubmitEditing={() => passwordRef.current?.focus()}
        submitBehavior="submit"
      />
      <InputField
        ref={passwordRef}
        password
        label="Password"
        value={password}
        onChangeText={setPassword}
        error={submitted ? passwordError : undefined}
        autoCapitalize="none"
        autoComplete="current-password"
        returnKeyType="go"
        onSubmitEditing={submit}
      />
      <View style={{ gap: spacing.md }}>
        <PrimaryButton label="Log in" loading={loading} onPress={submit} />
        <SecondaryButton label="Create account" onPress={() => router.push('/register')} />
        <TextButton label="Forgot password?" onPress={() => router.push('/forgot-password')} />
      </View>
    </Screen>
  );
}
