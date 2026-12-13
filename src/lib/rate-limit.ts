import "server-only";

export type RateLimiter = {
  check(key: string): Promise<{ ok: boolean }>;
};

// Fixed-window, per-process limiter. On serverless each instance keeps its
// own counters, so this is best-effort; swap this file's export for an
// Upstash Redis implementation of RateLimiter to share state.
export function createMemoryRateLimiter(
  limit: number,
  windowMs: number,
  now: () => number = Date.now,
): RateLimiter {
  const hits = new Map<string, { count: number; resetAt: number }>();

  return {
    async check(key) {
      const t = now();
      for (const [k, v] of hits) {
        if (v.resetAt <= t) hits.delete(k);
      }
      const entry = hits.get(key);
      if (!entry) {
        hits.set(key, { count: 1, resetAt: t + windowMs });
        return { ok: true };
      }
      entry.count += 1;
      return { ok: entry.count <= limit };
    },
  };
}

export const contactRateLimiter: RateLimiter = createMemoryRateLimiter(
  5,
  10 * 60 * 1000,
);
