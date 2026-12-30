import {
  EMOTIONS,
  type DistributionItem,
  type Emotion,
  type Session,
  type TimelineSegment,
  type Trend,
  type User,
} from './types';

/** JSON shapes sent by FastAPI. If your backend differs, this is the file to change. */
export interface WireUser {
  id: string | number;
  name: string;
  email: string;
}

export interface WireSession {
  id: string | number;
  created_at: string;
  duration_seconds: number;
  emotion: string | null;
  confidence: number;
  trend?: string | null;
  timeline?: { emotion: string; start: number; end: number }[];
  distribution?: Record<string, number> | null;
  advice?: string | string[] | null;
}

/** Common label names used by facial-expression datasets such as FER-2013. */
const ALIASES: Record<string, Emotion> = {
  happy: 'happiness',
  joy: 'happiness',
  sad: 'sadness',
  angry: 'anger',
  fearful: 'fear',
  scared: 'fear',
  surprised: 'surprise',
  disgusted: 'disgust',
  calm: 'neutral',
};

export function toEmotion(label: string | null | undefined): Emotion {
  const key = (label ?? '').trim().toLowerCase();
  if ((EMOTIONS as readonly string[]).includes(key)) return key as Emotion;
  return ALIASES[key] ?? 'unclear';
}

function toTrend(value: string | null | undefined): Trend {
  const key = (value ?? '').trim().toLowerCase();
  if (['rising', 'increasing', 'up'].includes(key)) return 'rising';
  if (['falling', 'decreasing', 'down'].includes(key)) return 'falling';
  return 'steady';
}

/** The contract is 0–1, but 0–100 is accepted too. */
const toRatio = (value: number) => {
  const ratio = value > 1 ? value / 100 : value;
  return Math.min(1, Math.max(0, ratio || 0));
};

/** Python's naive UTC datetimes have no offset, which JS would read as local time. */
const toDate = (iso: string) => new Date(/(z|[+-]\d{2}:?\d{2})$/i.test(iso) ? iso : `${iso}Z`);

function toDistribution(
  wire: WireSession['distribution'],
  timeline: TimelineSegment[],
): DistributionItem[] {
  const totals = new Map<Emotion, number>();
  const add = (emotion: Emotion, amount: number) =>
    totals.set(emotion, (totals.get(emotion) ?? 0) + amount);

  if (wire && Object.keys(wire).length > 0) {
    Object.entries(wire).forEach(([label, value]) => add(toEmotion(label), value));
  } else {
    timeline.forEach(({ emotion, start, end }) => add(emotion, end - start));
  }

  const sum = [...totals.values()].reduce((a, b) => a + b, 0);
  if (sum <= 0) return [];
  return [...totals]
    .map(([emotion, amount]) => ({ emotion, share: amount / sum }))
    .filter(({ share }) => share >= 0.005)
    .sort((a, b) => b.share - a.share);
}

export const toUser = (wire: WireUser): User => ({
  id: String(wire.id),
  name: wire.name,
  email: wire.email,
});

export function toSession(wire: WireSession): Session {
  const timeline = (wire.timeline ?? []).map((segment) => ({
    ...segment,
    emotion: toEmotion(segment.emotion),
  }));
  return {
    id: String(wire.id),
    createdAt: toDate(wire.created_at),
    durationSeconds: Math.round(wire.duration_seconds),
    emotion: toEmotion(wire.emotion),
    confidence: toRatio(wire.confidence),
    trend: toTrend(wire.trend),
    timeline,
    distribution: toDistribution(wire.distribution, timeline),
    advice: [wire.advice ?? []].flat().filter((line) => line.trim().length > 0),
  };
}
