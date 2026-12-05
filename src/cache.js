export function createCache({ now = () => Date.now() } = {}) {
  const store = new Map();
  const inflight = new Map();

  return {
    get size() {
      return store.size;
    },
    async remember(key, ttlMs, fn) {
      const hit = store.get(key);
      if (hit && hit.expiresAt > now()) return hit.value;
      if (inflight.has(key)) return inflight.get(key);
      const pending = Promise.resolve()
        .then(fn)
        .then((value) => {
          store.set(key, { value, expiresAt: now() + ttlMs });
          inflight.delete(key);
          return value;
        })
        .catch((error) => {
          inflight.delete(key);
          throw error;
        });
      inflight.set(key, pending);
      return pending;
    },
  };
}

export function createDailyQuota(limit, { now = () => Date.now() } = {}) {
  let day = '';
  let count = 0;
  return {
    get count() {
      return count;
    },
    tryTake() {
      const current = new Date(now()).toISOString().slice(0, 10);
      if (current !== day) {
        day = current;
        count = 0;
      }
      if (count >= limit) return false;
      count += 1;
      return true;
    },
  };
}

export async function mapPool(fns, limit) {
  const out = new Array(fns.length);
  let cursor = 0;
  const workers = Array.from({ length: Math.min(limit, fns.length) }, async () => {
    while (cursor < fns.length) {
      const index = cursor;
      cursor += 1;
      out[index] = await fns[index]();
    }
  });
  await Promise.all(workers);
  return out;
}
