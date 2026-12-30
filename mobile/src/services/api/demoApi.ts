import { toSession, type WireSession } from './mappers';
import { ApiError, type FreeloraApi, type Session, type User } from './types';

/**
 * Sample data for exploring the UI without a backend. No analysis happens here:
 * every check-in returns the same example, and the UI labels it as a demo.
 */
const wait = (ms = 500) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const SAMPLE: Omit<WireSession, 'id' | 'created_at'> = {
  duration_seconds: 20,
  emotion: 'anger',
  confidence: 0.31,
  trend: 'falling',
  timeline: [
    { emotion: 'neutral', start: 0, end: 2 },
    { emotion: 'sadness', start: 2, end: 16 },
    { emotion: 'anger', start: 16, end: 20 },
  ],
  distribution: { sadness: 0.68, anger: 0.19, neutral: 0.08, unclear: 0.05 },
  advice: [
    'Lower your voice and give space before talking about the problem.',
    'Offer a short break or a simple choice (water, a walk, quiet time).',
  ],
};

function seed(): Session[] {
  const at = (daysAgo: number, hours: number, minutes: number) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    date.setHours(hours, minutes, 0, 0);
    return date.toISOString();
  };
  return [
    toSession({ ...SAMPLE, id: 'demo-1', created_at: at(1, 20, 15) }),
    toSession({
      id: 'demo-2',
      created_at: at(3, 9, 40),
      duration_seconds: 20,
      emotion: 'happiness',
      confidence: 0.74,
      trend: 'rising',
      timeline: [
        { emotion: 'neutral', start: 0, end: 6 },
        { emotion: 'happiness', start: 6, end: 20 },
      ],
      advice: ['Take a moment to enjoy this feeling, and notice what helped.'],
    }),
    toSession({
      id: 'demo-3',
      created_at: at(6, 18, 5),
      duration_seconds: 16,
      emotion: 'neutral',
      confidence: 0.62,
      trend: 'steady',
      timeline: [{ emotion: 'neutral', start: 0, end: 16 }],
      advice: ['A steady moment is a good time for one small task you have been putting off.'],
    }),
  ];
}

export function createDemoApi(): FreeloraApi {
  let sessions = seed();
  let nextId = 1;

  const signIn = async (name: string, email: string) => {
    await wait();
    sessions = seed();
    const user: User = { id: 'demo', name, email };
    return { token: 'demo', user };
  };

  return {
    setToken: () => {},
    login: (email) => {
      const local = email.split(/[@.+\d_-]/)[0] || 'friend';
      return signIn(local.charAt(0).toUpperCase() + local.slice(1), email);
    },
    register: (name, email) => signIn(name, email),
    requestPasswordReset: () => wait(),
    me: async () => null,
    deleteAccount: () => wait(),

    startSession: async () => {
      await wait(300);
      return `demo-new-${nextId++}`;
    },
    sendFrame: async () => {
      await wait(150);
      return { faceDetected: null };
    },
    finishSession: async (id) => {
      await wait(900);
      const session = toSession({ ...SAMPLE, id, created_at: new Date().toISOString() });
      sessions = [session, ...sessions];
      return session;
    },
    cancelSession: async () => {},

    listSessions: async () => {
      await wait();
      return sessions;
    },
    getSession: async (id) => {
      await wait(200);
      const found = sessions.find((session) => session.id === id);
      if (!found) throw new ApiError("We couldn't find that.", 404);
      return found;
    },
    deleteHistory: async () => {
      await wait();
      sessions = [];
    },
  };
}
