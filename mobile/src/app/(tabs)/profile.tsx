import { useState } from 'react';
import { Switch, View } from 'react-native';

import { DemoNotice } from '@/components/brand/DemoNotice';
import { PrivacyModal } from '@/components/brand/PrivacyModal';
import { DangerButton, SecondaryButton, TextButton } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Screen } from '@/components/ui/Screen';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Text } from '@/components/ui/Text';
import { TopBar } from '@/components/ui/TopBar';
import { useAuth } from '@/contexts/AuthContext';
import { useFeedback } from '@/contexts/FeedbackContext';
import { usePreferences } from '@/contexts/PreferencesContext';
import { useSessions } from '@/contexts/SessionsContext';
import { errorMessage } from '@/services/api';
import { makeStyles, radius, spacing, useTheme } from '@/theme';

export default function Profile() {
  const styles = useStyles();
  const { user, logout, deleteAccount } = useAuth();
  const { clear } = useSessions();
  const { toast, confirm } = useFeedback();
  const { preferences, update } = usePreferences();
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [busy, setBusy] = useState<'history' | 'account' | null>(null);

  const run = async (kind: 'history' | 'account', action: () => Promise<void>, done: string) => {
    setBusy(kind);
    try {
      await action();
      toast(done);
    } catch (error) {
      toast(errorMessage(error), 'error');
    } finally {
      setBusy(null);
    }
  };

  const onDeleteHistory = async () => {
    const confirmed = await confirm({
      title: 'Delete your history?',
      message: 'All past sessions will be removed. This cannot be undone.',
      confirmLabel: 'Delete history',
      cancelLabel: 'Keep it',
      destructive: true,
    });
    if (confirmed) await run('history', clear, 'Your history was deleted.');
  };

  const onDeleteAccount = async () => {
    const confirmed = await confirm({
      title: 'Delete your account?',
      message: 'Your account and all sessions will be removed for good. This cannot be undone.',
      confirmLabel: 'Delete account',
      cancelLabel: 'Keep my account',
      destructive: true,
    });
    if (confirmed) await run('account', deleteAccount, 'Your account was deleted.');
  };

  const onLogout = async () => {
    const confirmed = await confirm({
      title: 'Log out?',
      message: 'You can come back whenever you like.',
      confirmLabel: 'Log out',
      cancelLabel: 'Stay',
    });
    if (confirmed) await logout();
  };

  return (
    <Screen inTabs header={<TopBar title="Profile" />}>
      <DemoNotice />
      <Card style={styles.user}>
        <View style={styles.avatar}>
          <Text variant="title" color="onPrimarySoft" accessibilityRole="text">
            {user?.name.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View style={styles.fill}>
          <Text variant="title">{user?.name}</Text>
          <Text variant="label" color="textMuted">
            {user?.email}
          </Text>
        </View>
      </Card>

      <Card style={styles.group}>
        <SectionHeader title="Privacy settings" />
        <Toggle
          label="Hide recent session on Home"
          description="Keeps your last emotion out of sight when others can see your screen."
          value={preferences.hideRecentSession}
          onChange={(hideRecentSession) => update({ hideRecentSession })}
        />
        <TextButton label="How your photos are used" onPress={() => setShowPrivacy(true)} />
      </Card>

      <Card style={styles.group}>
        <SectionHeader title="Your data" />
        <SecondaryButton
          label="Delete history"
          icon="trash-can-outline"
          loading={busy === 'history'}
          disabled={busy !== null}
          onPress={() => void onDeleteHistory()}
        />
        <DangerButton
          label="Delete account"
          icon="account-remove-outline"
          loading={busy === 'account'}
          disabled={busy !== null}
          onPress={() => void onDeleteAccount()}
        />
      </Card>

      <SecondaryButton
        label="Log out"
        icon="logout"
        disabled={busy !== null}
        onPress={() => void onLogout()}
      />
      <Text variant="caption" color="textMuted" center>
        Freelora offers emotional guidance, not medical advice.
      </Text>
      <PrivacyModal visible={showPrivacy} onClose={() => setShowPrivacy(false)} />
    </Screen>
  );
}

interface ToggleProps {
  label: string;
  description: string;
  value: boolean;
  onChange(value: boolean): void;
}

function Toggle({ label, description, value, onChange }: ToggleProps) {
  const styles = useStyles();
  const { colors } = useTheme();
  return (
    <View style={styles.toggle}>
      <View style={styles.fill}>
        <Text variant="label">{label}</Text>
        <Text variant="caption" color="textMuted">
          {description}
        </Text>
      </View>
      <Switch
        accessibilityLabel={label}
        value={value}
        onValueChange={onChange}
        trackColor={{ true: colors.primary, false: colors.slate }}
        thumbColor={colors.card}
      />
    </View>
  );
}

const useStyles = makeStyles(({ colors }) => ({
  fill: { flex: 1 },
  user: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  group: { gap: spacing.lg },
  toggle: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
}));
