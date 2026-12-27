import type { Review } from '@/content/types';
import { isReview } from './mode';

export function isVisible(entry: Review, review: boolean = isReview()): boolean {
  if (entry.status === 'withdrawn') return false;
  return review || entry.status === 'approved';
}

export function visible<T extends Review>(entries: readonly T[], review: boolean = isReview()): T[] {
  return entries.filter((entry) => isVisible(entry, review));
}

/** True when a value is still a bracketed placeholder. */
export function isPlaceholder(value: string): boolean {
  return value.includes('[');
}
