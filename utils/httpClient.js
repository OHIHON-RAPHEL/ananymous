// utils/httpClient.js
import axios from 'axios';

// ---- simple concurrency limiter (no extra deps) ----
const MAX_CONCURRENT = 2;
let active = 0;
const queue = [];

function runNext() {
  if (active >= MAX_CONCURRENT) return;
  const job = queue.shift();
  if (!job) return;
  active++;
  job().finally(() => {
    active--;
    runNext();
  });
}

function schedule(fn) {
  return new Promise((resolve, reject) => {
    queue.push(() => fn().then(resolve, reject));
    runNext();
  });
}

// ---- axios instance ----
export const http = axios.create({
  // baseURL: set this if you want: e.g. process.env.EXPO_PUBLIC_API
  timeout: 15000,
});

// map to dedupe identical requests (single-flight)
const inflight = new Map();
// key builder for GETs: url + sorted params
function keyOf(config) {
  const u = config.url || '';
  const p = config.params ? JSON.stringify(config.params) : '';
  const d = config.method === 'get' ? '' : JSON.stringify(config.data || {});
  return `${config.method || 'get'}|${u}|${p}|${d}`;
}

// request wrapper that applies queue + single-flight
export async function queuedRequest(config, { singleFlight = true } = {}) {
  const key = singleFlight ? keyOf(config) : null;

  if (key && inflight.has(key)) {
    // return same promise if identical call is already running
    return inflight.get(key);
  }

  const job = schedule(() => http.request(config));
  if (key) inflight.set(key, job);
  try {
    const res = await job;
    return res;
  } finally {
    if (key) inflight.delete(key);
  }
}

// ---- 429/5xx retry with Retry-After support ----
http.interceptors.response.use(
  (res) => res,
  async (error) => {
    const cfg = error?.config;
    const status = error?.response?.status;

    // only retry idempotent-ish GETs (safe) or explicitly allowed
    const method = (cfg?.method || 'get').toLowerCase();
    const canRetry = method === 'get';

    if (!cfg || !canRetry || !(status === 429 || status >= 500)) {
      return Promise.reject(error);
    }

    // retry metadata
    cfg.__retryCount = cfg.__retryCount || 0;
    const max = 2; // at most 2 retries
    if (cfg.__retryCount >= max) return Promise.reject(error);

    cfg.__retryCount += 1;

    // respect Retry-After (sec) if present, else exponential backoff
    const ra = error?.response?.headers?.['retry-after'];
    let delay = ra ? parseInt(ra, 10) * 1000 : 500 * Math.pow(2, cfg.__retryCount - 1);
    // add jitter
    delay += Math.floor(Math.random() * 200);

    await new Promise((r) => setTimeout(r, delay));
    return http.request(cfg); // re-dispatch
  }
);
