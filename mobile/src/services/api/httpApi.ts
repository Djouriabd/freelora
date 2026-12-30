import { toFramePart } from './framePart';
import { toSession, toUser, type WireSession, type WireUser } from './mappers';
import { ApiError, type FreeloraApi } from './types';

const TIMEOUT_MS = 15_000;

interface RequestOptions {
  method?: 'GET' | 'POST' | 'DELETE';
  json?: unknown;
  form?: FormData;
}

interface WireAuth {
  access_token: string;
  user: WireUser;
}

export function createHttpApi(baseUrl: string, onUnauthorized: () => void): FreeloraApi {
  let token: string | null = null;

  async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    const sentToken = token;
    try {
      const response = await fetch(`${baseUrl}${path}`, {
        method: options.method ?? 'GET',
        headers: {
          Accept: 'application/json',
          ...(options.json !== undefined && { 'Content-Type': 'application/json' }),
          ...(sentToken && { Authorization: `Bearer ${sentToken}` }),
        },
        body: options.form ?? (options.json !== undefined ? JSON.stringify(options.json) : undefined),
        signal: controller.signal,
      });
      const text = await response.text();
      if (!response.ok) {
        // Ignore late 401s from a session that has already been replaced.
        if (response.status === 401 && sentToken && sentToken === token) onUnauthorized();
        throw new ApiError(describeFailure(response.status, text), response.status);
      }
      return (text ? JSON.parse(text) : undefined) as T;
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError("We couldn't reach Freelora. Check your connection and try again.");
    } finally {
      clearTimeout(timer);
    }
  }

  const authenticate = async (path: string, json: unknown) => {
    const result = await request<WireAuth>(path, { method: 'POST', json });
    return { token: result.access_token, user: toUser(result.user) };
  };
  const sessionPath = (id: string) => `/sessions/${encodeURIComponent(id)}`;

  return {
    setToken: (value) => {
      token = value;
    },
    login: (email, password) => authenticate('/auth/login', { email, password }),
    register: (name, email, password) => authenticate('/auth/register', { name, email, password }),
    requestPasswordReset: (email) =>
      request('/auth/forgot-password', { method: 'POST', json: { email } }),
    me: async () => toUser(await request<WireUser>('/auth/me')),
    deleteAccount: () => request('/auth/me', { method: 'DELETE' }),

    startSession: async () => {
      const { id } = await request<{ id: string | number }>('/sessions', { method: 'POST' });
      return String(id);
    },
    sendFrame: async (id, uri, elapsedMs) => {
      const form = new FormData();
      form.append('file', await toFramePart(uri), 'frame.jpg');
      form.append('elapsed_ms', String(Math.round(elapsedMs)));
      const result = await request<{ face_detected?: boolean } | undefined>(
        `${sessionPath(id)}/frames`,
        { method: 'POST', form },
      );
      return { faceDetected: result?.face_detected ?? null };
    },
    finishSession: async (id) =>
      toSession(await request<WireSession>(`${sessionPath(id)}/finish`, { method: 'POST' })),
    cancelSession: (id) => request(sessionPath(id), { method: 'DELETE' }),

    listSessions: async () => (await request<WireSession[]>('/sessions')).map(toSession),
    getSession: async (id) => toSession(await request<WireSession>(sessionPath(id))),
    deleteHistory: () => request('/sessions', { method: 'DELETE' }),
  };
}

function describeFailure(status: number, body: string): string {
  try {
    // FastAPI: HTTPException has a string detail; validation errors have a list.
    const { detail } = JSON.parse(body) as { detail?: unknown };
    if (typeof detail === 'string' && status < 500) return detail;
  } catch {
    // Not JSON; use the generic messages below.
  }
  if (status === 401) return 'Please log in again.';
  if (status === 404) return "We couldn't find that.";
  if (status === 422) return 'Some details look incorrect. Please check and try again.';
  return 'Freelora is having trouble right now. Please try again soon.';
}
