import type { CameraView } from 'expo-camera';
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { AppState } from 'react-native';

import { api, ApiError, errorMessage, type Session } from '@/services/api';
import { captureFrame } from '@/services/captureFrame';
import { discardFrame } from '@/services/api/framePart';

export const SCAN_SECONDS = 20;
const FRAME_INTERVAL_MS = 1000;
const MAX_FAILURES_IN_A_ROW = 3;

export type ScanStatus = 'idle' | 'scanning' | 'finishing';

interface Run {
  sessionId: string | null;
  stopped: boolean;
  cancelled: boolean;
  wake: () => void;
}

interface Options {
  camera: RefObject<CameraView | null>;
  onFinished(session: Session): void;
  onError(message: string): void;
}

/**
 * Captures about one frame per second and sends each to the backend.
 * Frames go one at a time, so a slow network lowers the frame rate instead of
 * building a queue. All emotion analysis happens on the server.
 */
export function useEmotionScan({ camera, onFinished, onError }: Options) {
  const [status, setStatus] = useState<ScanStatus>('idle');
  const [faceMissing, setFaceMissing] = useState(false);
  const activeRun = useRef<Run | null>(null);

  const cancel = useCallback(() => {
    const run = activeRun.current;
    if (!run) return;
    run.cancelled = true;
    run.wake();
    activeRun.current = null;
    if (run.sessionId) api.cancelSession(run.sessionId).catch(() => {});
    setStatus('idle');
    setFaceMissing(false);
  }, []);

  const stop = useCallback(() => {
    if (!activeRun.current) return;
    activeRun.current.stopped = true;
    activeRun.current.wake();
    setStatus('finishing');
  }, []);

  const start = useCallback(async () => {
    if (activeRun.current) return;
    const run: Run = { sessionId: null, stopped: false, cancelled: false, wake: () => {} };
    activeRun.current = run;
    setStatus('scanning');
    setFaceMissing(false);

    try {
      const sessionId = await api.startSession();
      run.sessionId = sessionId;
      if (run.cancelled) {
        api.cancelSession(sessionId).catch(() => {});
        return;
      }

      const startedAt = Date.now();
      let sent = 0;
      let failures = 0;
      while (!run.stopped && !run.cancelled) {
        const elapsed = Date.now() - startedAt;
        if (elapsed >= SCAN_SECONDS * 1000) break;
        try {
          if (!camera.current) throw new ApiError('The camera is not ready yet. Please try again.');
          const uri = await captureFrame(camera.current);
          try {
            if (run.cancelled) return;
            const feedback = await api.sendFrame(sessionId, uri, elapsed);
            sent += 1;
            failures = 0;
            if (!run.cancelled) setFaceMissing(feedback.faceDetected === false);
          } finally {
            discardFrame(uri);
          }
        } catch (error) {
          failures += 1;
          if (failures >= MAX_FAILURES_IN_A_ROW) throw error;
        }
        const rest = FRAME_INTERVAL_MS - (Date.now() - startedAt - elapsed);
        if (rest > 0 && !run.stopped && !run.cancelled) {
          await new Promise<void>((resolve) => {
            const timer = setTimeout(resolve, rest);
            run.wake = () => {
              clearTimeout(timer);
              resolve();
            };
          });
        }
      }
      if (run.cancelled) return;
      if (sent === 0) throw new ApiError("We didn't get a clear picture. Let's try once more.");

      setStatus('finishing');
      const session = await api.finishSession(sessionId);
      if (run.cancelled) return;
      activeRun.current = null;
      onFinished(session);
    } catch (error) {
      if (run.cancelled) return;
      cancel();
      onError(errorMessage(error));
    }
  }, [camera, cancel, onError, onFinished]);

  // Never keep capturing after the person leaves the screen or the app.
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'background') cancel();
    });
    return () => {
      subscription.remove();
      cancel();
    };
  }, [cancel]);

  return { status, faceMissing, start, stop };
}
