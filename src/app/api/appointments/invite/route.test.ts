import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { createInviteHandler, createRateLimiter, signInvite, verifyInvite, type InviteDeps } from './handler';
import { POST } from './route';

// Clearly fake fixtures.
const SECRET = 'fake-test-secret-fake-test-secret-00';
const URL_PRIVATE = 'https://calendly.com/fake-fixture/private';
const NOW = 1_800_000_000_000;
const good = signInvite('fixture-01', NOW / 1000 + 60, SECRET);

const request = (body: string, headers: Record<string, string> = {}) =>
  new Request('http://localhost/api/appointments/invite', { method: 'POST', body, headers });
const post = (code: unknown, headers?: Record<string, string>) => request(JSON.stringify({ code }), headers);

const handler = (over: Partial<InviteDeps> = {}) =>
  createInviteHandler({
    enabled: () => true,
    env: () => ({ APPOINTMENT_INVITE_SECRET: SECRET, CALENDLY_INVITE_URL: URL_PRIVATE }),
    store: { redeem: async () => true },
    now: () => NOW,
    ...over,
  });

beforeEach(() => void vi.spyOn(console, 'error').mockImplementation(() => {}));
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe('invite code', () => {
  test('accepts a genuine unexpired code only', () => {
    expect(verifyInvite(good, SECRET, NOW)?.id).toBe('fixture-01');
    expect(verifyInvite(good, `${SECRET}x`, NOW)).toBeNull();
    expect(verifyInvite(good, SECRET, NOW + 61_000)).toBeNull();
    expect(verifyInvite(`${good}a`, SECRET, NOW)).toBeNull();
    expect(verifyInvite('x'.repeat(200), SECRET, NOW)).toBeNull();
  });
});

describe('invite API', () => {
  test('returns 404 while the flag is off', async () => {
    vi.stubEnv('SITE_MODE', 'publish');

    expect((await POST(post(good))).status).toBe(404);
  });

  test('fails closed without a single-use store', async () => {
    const response = await handler({ store: null })(post(good));

    expect(response.status).toBe(403);
    expect(await response.text()).not.toContain('calendly');
  });

  test('releases the link only after the check and only once', async () => {
    const used = new Set<string>();
    const handle = handler({ store: { redeem: async (id) => !used.has(id) && !!used.add(id) } });

    const first = await handle(post(good));
    const second = await handle(post(good));

    expect(await first.json()).toEqual({ url: URL_PRIVATE });
    expect(second.status).toBe(403);
  });

  test.each([
    ['a wrong code', post('wrong'), {}, 403],
    ['bad JSON', request('{'), {}, 400],
    ['a non-string code', post(42), {}, 400],
    ['an oversized body', request('x'.repeat(2000)), {}, 400],
    ['an oversized declared length', post(good, { 'content-length': '5000' }), {}, 400],
    ['missing configuration', post(good), { env: () => ({}) }, 403],
    ['a failing store', post(good), { store: { redeem: () => Promise.reject(new Error('down')) } }, 503],
  ])('refuses %s', async (_name, req, over, status) => {
    expect((await handler(over)(req.clone())).status).toBe(status);
  });

  test('limits repeated attempts per caller and in total, then resets', async () => {
    const handle = handler({ limit: createRateLimiter(2, 3, 1000) });
    const from = (ip: string) => handle(post('wrong', { 'x-forwarded-for': ip })).then((r) => r.status);

    expect([await from('a'), await from('a'), await from('a'), await from('b'), await from('c')]).toEqual([403, 403, 429, 403, 429]);
    const limit = createRateLimiter(1, 1, 1000);
    expect([limit('a', 5000), limit('a', 5001), limit('a', 6000)]).toEqual([true, false, true]);
  });
});
