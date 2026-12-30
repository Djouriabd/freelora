# Freelora mobile app

React Native (Expo SDK 58, TypeScript, Expo Router). The app takes photos during a
check-in, sends them to the FastAPI backend, and shows the result. It never runs AI itself.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `a` for an Android emulator.

Without a backend URL the app starts in **demo mode**: any email and password work, and every
scan returns the same sample result. A yellow label shows this on the affected screens.

## Connect the backend

1. Copy `.env.example` to `.env` and set `EXPO_PUBLIC_API_URL`, e.g. `http://192.168.1.20:8000`.
   On a real phone, use your computer's LAN IP, not `localhost`.
2. Start FastAPI so the phone can reach it: `uvicorn main:app --host 0.0.0.0 --port 8000`.
3. Restart Expo with `npx expo start -c`.

Release builds need an `https://` URL: Android and iOS block plain HTTP by default.

### API contract

The app expects these endpoints. If yours differ, change
`src/services/api/httpApi.ts` (paths and requests) and `src/services/api/mappers.ts` (JSON shapes).
No screen needs to change.

| Method and path | Request | Response |
| --- | --- | --- |
| `POST /auth/register` | JSON `name`, `email`, `password` | `{ access_token, user }` |
| `POST /auth/login` | JSON `email`, `password` | `{ access_token, user }` |
| `POST /auth/forgot-password` | JSON `email` | any 2xx |
| `GET /auth/me` | | `user`: `{ id, name, email }` |
| `DELETE /auth/me` | | any 2xx |
| `POST /sessions` | | `{ id }` |
| `POST /sessions/{id}/frames` | multipart `file` (JPEG, 640 px wide), `elapsed_ms` | optional `{ face_detected: bool }` |
| `POST /sessions/{id}/finish` | | session |
| `DELETE /sessions/{id}` | sent when a scan is cancelled | any 2xx |
| `GET /sessions` | | list of sessions |
| `GET /sessions/{id}` | | session |
| `DELETE /sessions` | | any 2xx |

Everything except register, login and forgot-password sends `Authorization: Bearer <token>`.
A 401 on those logs the person out. Errors use FastAPI's `{ "detail": "message" }`, and a string
`detail` on a 4xx is shown to the user.

A session:

```json
{
  "id": "abc",
  "created_at": "2026-12-29T20:15:00Z",
  "duration_seconds": 20,
  "emotion": "anger",
  "confidence": 0.31,
  "trend": "falling",
  "timeline": [
    { "emotion": "neutral", "start": 0, "end": 2 },
    { "emotion": "sadness", "start": 2, "end": 16 },
    { "emotion": "anger", "start": 16, "end": 20 }
  ],
  "distribution": { "sadness": 0.68, "anger": 0.19, "neutral": 0.08, "unclear": 0.05 },
  "advice": ["Offer a short break or a simple choice."]
}
```

- `emotion`: happiness, neutral, sadness, anger, fear, surprise, disgust or unclear. Labels such as
  `happy`, `sad` and `angry` also work. Anything unknown shows as Unclear.
- `trend`: rising, falling or steady.
- `distribution` is optional; without it the app calculates it from `timeline`.

A scan sends about one frame per second for up to 20 seconds, one request at a time. Change this at
the top of `src/hooks/useEmotionScan.ts`.

## Structure

```
src/
  app/          screens and navigation (each file is a route)
  components/   ui (buttons, cards, dialogs...), emotion, brand, navigation
  contexts/     auth, sessions, preferences, toasts and dialogs
  hooks/        scan loop, session loading
  services/     API client, demo data, storage, photo capture
  theme/        colors, fonts, spacing; a dark palette is prepared but not enabled
  utils/        emotion labels and icons, formatting, daily quotes
```

## Checks

```bash
npm run typecheck
npm run lint
npx expo-doctor
```

## Before publishing

- Replace `com.freelora.app` in `app.json` if you use another app ID.
- Add the server's data retention to `src/components/brand/PrivacyModal.tsx` and check that every
  statement there matches what the backend does.
