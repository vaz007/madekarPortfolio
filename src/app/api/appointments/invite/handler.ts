import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

const MAX_BODY = 1024;
const MAX_CODE = 128;
const MIN_SECRET = 32;
const CODE = /^([A-Za-z0-9_-]{8,48})\.(\d{10})\.([A-Za-z0-9_-]{43})$/;

/** Marks an invitation as used. Must be durable and atomic: true only the first time. */
export type InviteStore = { redeem: (id: string, expiresAt: number) => Promise<boolean> };

export type InviteDeps = {
  enabled: () => boolean;
  env: () => Record<string, string | undefined>;
  store: InviteStore | null;
  now?: () => number;
  limit?: RateLimiter;
};

export type RateLimiter = (key: string, now: number) => boolean;

/** Per-process limit: per caller, plus a ceiling for everyone because the caller key can be forged. */
export function createRateLimiter(perKey = 5, total = 30, windowMs = 60_000): RateLimiter {
  let start = 0;
  let count = 0;
  const hits = new Map<string, number>();
  return (key, now) => {
    if (now - start >= windowMs) {
      start = now;
      count = 0;
      hits.clear();
    }
    const used = hits.get(key) ?? 0;
    if (used >= perKey || count >= total) return false;
    hits.set(key, used + 1);
    count += 1;
    return true;
  };
}

/** Code format: <id>.<expiry, unix seconds>.<HMAC-SHA256 of "id.expiry", base64url>. */
export function signInvite(id: string, expiresAt: number, secret: string): string {
  const payload = `${id}.${expiresAt}`;
  return `${payload}.${createHmac('sha256', secret).update(payload).digest('base64url')}`;
}

export function verifyInvite(code: string, secret: string, now: number) {
  const match = code.length <= MAX_CODE ? CODE.exec(code) : null;
  if (!match) return null;
  const [, id = '', expiry = ''] = match;
  const digest = (value: string) => createHash('sha256').update(value).digest();
  const genuine = timingSafeEqual(digest(code), digest(signInvite(id, Number(expiry), secret)));
  return genuine && Number(expiry) * 1000 > now ? { id, expiresAt: Number(expiry) } : null;
}

const reply = (status: number, body: Record<string, unknown> = {}) =>
  Response.json(body, { status, headers: { 'cache-control': 'no-store' } });

async function readCode(request: Request): Promise<string | null> {
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY) return null;
  const raw = await request.text();
  if (raw.length > MAX_BODY) return null;
  try {
    const body: unknown = JSON.parse(raw);
    const code = (body as { code?: unknown } | null)?.code;
    return typeof code === 'string' && code.length <= MAX_CODE ? code.trim() : null;
  } catch {
    return null; // Malformed JSON is an invalid request, answered with 400.
  }
}

/** Fails closed: without a secret, a private link and a single-use store, nothing is released. */
export function createInviteHandler({ enabled, env, store, now = Date.now, limit = createRateLimiter() }: InviteDeps) {
  return async function handle(request: Request): Promise<Response> {
    if (!enabled()) return reply(404);
    const caller = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    if (!limit(caller, now())) return reply(429);
    const code = await readCode(request);
    if (code === null) return reply(400);

    const { APPOINTMENT_INVITE_SECRET: secret, CALENDLY_INVITE_URL: url } = env();
    if (!secret || secret.length < MIN_SECRET || !url) {
      console.error('Invitation check refused: secret (32+ characters) or private link is not configured.');
      return reply(403);
    }
    const invite = verifyInvite(code, secret, now());
    if (!invite) return reply(403);
    if (!store) {
      console.error('Invitation check refused: no durable store exists to make codes single-use.');
      return reply(403);
    }
    try {
      return (await store.redeem(invite.id, invite.expiresAt)) ? reply(200, { url }) : reply(403);
    } catch (error) {
      console.error('Invitation store failed', error);
      return reply(503);
    }
  };
}
