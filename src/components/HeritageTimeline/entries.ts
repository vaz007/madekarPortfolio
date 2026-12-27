import { copy } from '@/content/copy';
import type { Firm, Milestone } from '@/content/types';
import { isPlaceholder, isVisible, visible } from '@/lib/visible';

export type TimelineEntry = { year: string; title: string; text?: string; open: boolean };

/** Six in all, less 1963 and Today. */
const MAX_MIDDLE = 4;
const FOUNDER_TOKEN = '[FOUNDER’S FULL NAME]';

function foundingText(firm: Firm, review: boolean): string | undefined {
  const text = copy.about.first.text.replace(FOUNDER_TOKEN, firm.founder.name);
  return review || (isVisible(firm, review) && !isPlaceholder(text)) ? text : undefined;
}

const verified = (m: Milestone) => m.year > 0 && m.source !== '' && ![m.title, m.text, m.source].some(isPlaceholder);

export function timelineEntries(list: readonly Milestone[], firm: Firm, review: boolean): TimelineEntry[] {
  const middle = visible(list, review)
    .filter((m) => review || verified(m))
    .sort((a, b) => a.year - b.year)
    .slice(0, MAX_MIDDLE)
    .map((m) => ({
      year: m.year ? String(m.year) : copy.about.openYear,
      title: m.title,
      text: m.text,
      open: m.status !== 'approved' || !m.year,
    }));
  const { first, today } = copy.about;
  return [
    { year: first.year, title: first.title, text: foundingText(firm, review), open: false },
    ...middle,
    { year: today.year, title: today.title, text: today.text, open: false },
  ];
}
