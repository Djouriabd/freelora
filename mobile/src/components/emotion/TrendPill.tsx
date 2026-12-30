import { Pill } from '@/components/ui/Pill';
import type { Trend } from '@/services/api';
import { trendMeta } from '@/utils/emotions';

export const TrendPill = ({ trend }: { trend: Trend }) => <Pill {...trendMeta[trend]} />;
