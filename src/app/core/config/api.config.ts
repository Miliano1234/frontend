declare global {
  interface Window {
    __APP_CONFIG__?: {
      API_BASE_URL?: string;
    };
  }
}

const browserHost =
  typeof window !== 'undefined' && window.location.hostname
    ? window.location.hostname
    : '127.0.0.1';

const defaultApiBaseUrl = `https://realestate-tl9o.onrender.com/api`;
const configuredApiBaseUrl =
  typeof window !== 'undefined' ? window.__APP_CONFIG__?.API_BASE_URL : undefined;

export const API_BASE_URL = (configuredApiBaseUrl || defaultApiBaseUrl).replace(/\/+$/, '');
