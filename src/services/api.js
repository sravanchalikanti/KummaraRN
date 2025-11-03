import axios from 'axios';
import { ENV } from '../config/env.js';

const api = axios.create({
  baseURL: ENV.BASE_URL,
  timeout: 15000,
});

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
};

export default api;

// ----- Retry mechanism (global) -----

const DEFAULT_RETRY = 2; // total retry attempts
const DEFAULT_RETRY_DELAY = 500; // ms

const sleep = (ms) => new Promise((resolve) => setTimeout(() => resolve(), ms));

function shouldRetry(error, config) {
  const { response, code } = error || {};

  if (typeof config.retryOn === 'function') {
    return config.retryOn(error);
  }

  if (Array.isArray(config.retryOn) && response) {
    return config.retryOn.includes(response.status);
  }

  if (!response) {
    return true; // network error/timeout
  }

  const status = response.status;
  if (status >= 500) return true;
  if (status === 429) return true;
  if (code === 'ECONNABORTED') return true; // timeout

  return false;
}

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const config = error.config || {};

    config.__retryCount = config.__retryCount || 0;
    const maxRetries = typeof config.retry === 'number' ? config.retry : DEFAULT_RETRY;
    const baseDelay = typeof config.retryDelay === 'number' ? config.retryDelay : DEFAULT_RETRY_DELAY;

    if (maxRetries <= 0) {
      return Promise.reject(error);
    }

    if (!shouldRetry(error, config)) {
      return Promise.reject(error);
    }

    if (config.__retryCount >= maxRetries) {
      return Promise.reject(error);
    }

    config.__retryCount += 1;

    let delayMs = baseDelay * Math.pow(2, config.__retryCount - 1);
    const retryAfter = error.response?.headers?.['retry-after'];
    if (retryAfter) {
      const parsed = Number(retryAfter);
      if (!Number.isNaN(parsed)) {
        delayMs = parsed * 1000;
      }
    }

    await sleep(delayMs);
    return api.request(config);
  }
);
