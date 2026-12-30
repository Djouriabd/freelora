import { View } from 'react-native';

import { Pill } from '@/components/ui/Pill';
import { isDemo } from '@/services/api';

/** Makes it obvious that no real analysis took place. */
export function DemoNotice() {
  if (!isDemo) return null;
  return (
    <View style={{ alignItems: 'center' }}>
      <Pill
        tone="amber"
        icon="information-outline"
        label="Demo mode • Sample data, no real analysis"
      />
    </View>
  );
}
