import type { IconName } from '@/components/ui/Icon';
import type { Emotion, Trend } from '@/services/api';
import type { ThemeColors } from '@/theme/colors';

interface EmotionMeta {
  label: string;
  icon: IconName;
  bar: keyof ThemeColors;
  soft: keyof ThemeColors;
  onSoft: keyof ThemeColors;
}

const blue = { bar: 'primary', soft: 'primarySoft', onSoft: 'onPrimarySoft' } as const;
const sage = { bar: 'sage', soft: 'sageSoft', onSoft: 'onSageSoft' } as const;
const amber = { bar: 'amber', soft: 'amberSoft', onSoft: 'onAmberSoft' } as const;
const coral = { bar: 'coral', soft: 'coralSoft', onSoft: 'onCoralSoft' } as const;
const slate = { bar: 'slate', soft: 'slateSoft', onSoft: 'onSlateSoft' } as const;

export const emotionMeta: Record<Emotion, EmotionMeta> = {
  happiness: { label: 'Happiness', icon: 'emoticon-happy-outline', ...coral },
  neutral: { label: 'Neutral', icon: 'emoticon-neutral-outline', ...slate, bar: 'sage' },
  sadness: { label: 'Sadness', icon: 'water-outline', ...blue },
  anger: { label: 'Anger', icon: 'lightning-bolt-outline', ...amber },
  fear: { label: 'Fear', icon: 'weather-windy', ...blue },
  surprise: { label: 'Surprise', icon: 'star-four-points-outline', ...coral },
  disgust: { label: 'Disgust', icon: 'emoticon-confused-outline', ...sage },
  unclear: { label: 'Unclear', icon: 'help-circle-outline', ...slate },
};

export const trendMeta: Record<Trend, { label: string; icon: IconName }> = {
  rising: { label: 'Rising', icon: 'trending-up' },
  falling: { label: 'Falling', icon: 'trending-down' },
  steady: { label: 'Steady', icon: 'trending-neutral' },
};
