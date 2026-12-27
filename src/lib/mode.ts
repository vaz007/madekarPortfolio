/**
 * Two builds. `publish` (default, fail closed) shows approved entries only and
 * fails if a page holds a placeholder. `review` shows drafts and placeholders
 * so the advocates can check them. Server only.
 */
export function isReview(env: Record<string, string | undefined> = process.env): boolean {
  return env.SITE_MODE === 'review';
}
