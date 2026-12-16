// Fixed-window rate limiter.
// With UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN set (free Upstash
// Redis, or the Vercel Marketplace integration), limits hold across all
// serverless instances. Without them it falls back to per-instance memory,
// which only slows down a single warm instance.

const WINDOW_SECONDS = 15 * 60;
const MAX_REQUESTS = 5;

const memory = new Map<string, { count: number; resetAt: number }>();

export function getClientIp(request: Request): string {
    // On Vercel these headers are set by the platform, not the client.
    const vercel = request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-real-ip');
    if (vercel) return vercel.split(',')[0].trim();
    const fwd = request.headers.get('x-forwarded-for');
    if (fwd) return fwd.split(',')[0].trim();
    return 'unknown';
}

async function upstash(key: string): Promise<number | null> {
    const url = process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN;
    if (!url || !token) return null;
    try {
        const res = await fetch(`${url}/multi-exec`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
            body: JSON.stringify([
                ['INCR', key],
                ['EXPIRE', key, String(WINDOW_SECONDS), 'NX'],
            ]),
            signal: AbortSignal.timeout(3000),
            cache: 'no-store',
        });
        if (!res.ok) return null;
        const data = (await res.json()) as { result: unknown }[];
        const count = Number(data?.[0]?.result);
        return Number.isFinite(count) ? count : null;
    } catch {
        return null;
    }
}

export async function checkRateLimit(key: string): Promise<boolean> {
    const remote = await upstash(`rl:${key}`);
    if (remote !== null) return remote <= MAX_REQUESTS;

    const now = Date.now();
    if (memory.size > 5000) {
        for (const [k, v] of memory) if (v.resetAt < now) memory.delete(k);
    }
    const rec = memory.get(key);
    if (!rec || rec.resetAt < now) {
        memory.set(key, { count: 1, resetAt: now + WINDOW_SECONDS * 1000 });
        return true;
    }
    rec.count += 1;
    return rec.count <= MAX_REQUESTS;
}
