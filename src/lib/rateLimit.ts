interface Bucket {
  count: number;
  resetAt: number;
  lockedUntil?: number;
}

const buckets = new Map<string, Bucket>();

export function checkRateLimit(
  key: string,
  maxAttempts = 10,
  windowMs = 60_000,
  lockoutMs = 0
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const existing = buckets.get(key);

  if (existing?.lockedUntil && existing.lockedUntil > now) {
    return {
      allowed: false,
      retryAfterSec: Math.ceil((existing.lockedUntil - now) / 1000),
    };
  }

  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  existing.count += 1;
  if (existing.count > maxAttempts) {
    if (lockoutMs > 0) {
      existing.lockedUntil = now + lockoutMs;
    }
    return {
      allowed: false,
      retryAfterSec: Math.ceil(((existing.lockedUntil || existing.resetAt) - now) / 1000),
    };
  }

  return { allowed: true, retryAfterSec: 0 };
}

export function resetRateLimit(key: string): void {
  buckets.delete(key);
}
