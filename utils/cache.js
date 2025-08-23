// utils/cache.js
export function createTTLCache(ttlMs = 60_000) {
  let entry = { ts: 0, data: null };
  return {
    get() {
      const now = Date.now();
      if (entry.data && now - entry.ts < ttlMs) return entry.data;
      return null;
    },
    set(data) {
      entry = { ts: Date.now(), data };
    },
    clear() {
      entry = { ts: 0, data: null };
    }
  };
}
