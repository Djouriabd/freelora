import { createDemoApi } from './demoApi';
import { createHttpApi } from './httpApi';

const baseUrl = (process.env.EXPO_PUBLIC_API_URL ?? '').trim().replace(/\/+$/, '');

/** True when no backend URL is configured, so the app shows sample data. */
export const isDemo = baseUrl === '';

let handleUnauthorized = () => {};
export const setUnauthorizedHandler = (handler: () => void) => {
  handleUnauthorized = handler;
};

export const api = isDemo ? createDemoApi() : createHttpApi(baseUrl, () => handleUnauthorized());

export * from './types';
