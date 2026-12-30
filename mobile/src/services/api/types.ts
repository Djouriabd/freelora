export const EMOTIONS = [
  'happiness',
  'neutral',
  'sadness',
  'anger',
  'fear',
  'surprise',
  'disgust',
  'unclear',
] as const;
export type Emotion = (typeof EMOTIONS)[number];
export type Trend = 'rising' | 'falling' | 'steady';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthResult {
  token: string;
  user: User;
}

export interface TimelineSegment {
  emotion: Emotion;
  /** Seconds from the start of the session. */
  start: number;
  end: number;
}

export interface DistributionItem {
  emotion: Emotion;
  /** Share of the session, 0–1. */
  share: number;
}

export interface Session {
  id: string;
  createdAt: Date;
  durationSeconds: number;
  emotion: Emotion;
  /** 0–1 */
  confidence: number;
  trend: Trend;
  timeline: TimelineSegment[];
  distribution: DistributionItem[];
  advice: string[];
}

export interface FrameFeedback {
  /** null when the backend does not report it. */
  faceDetected: boolean | null;
}

/** Everything the UI needs from a backend. Implemented by httpApi and demoApi. */
export interface FreeloraApi {
  setToken(token: string | null): void;
  login(email: string, password: string): Promise<AuthResult>;
  register(name: string, email: string, password: string): Promise<AuthResult>;
  requestPasswordReset(email: string): Promise<void>;
  /** null means "no newer information than what is cached". */
  me(): Promise<User | null>;
  deleteAccount(): Promise<void>;

  startSession(): Promise<string>;
  sendFrame(sessionId: string, uri: string, elapsedMs: number): Promise<FrameFeedback>;
  finishSession(sessionId: string): Promise<Session>;
  cancelSession(sessionId: string): Promise<void>;

  listSessions(): Promise<Session[]>;
  getSession(id: string): Promise<Session>;
  deleteHistory(): Promise<void>;
}

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export const errorMessage = (error: unknown) =>
  error instanceof ApiError ? error.message : 'Something went wrong. Please try again.';
