import { firm } from '@/content/firm';
import { milestones } from '@/content/milestones';
import type { Milestone } from '@/content/types';
import { timelineEntries } from './entries';

const real = (year: number, extra: Partial<Milestone> = {}): Milestone => ({ status: 'approved', year, title: `T${year}`, text: 'x.', source: 's', ...extra });

test('review: 1963, three open milestones, Today', () => {
  const list = timelineEntries(milestones, firm, true);
  expect(list.map((e) => e.year)).toEqual(['1963', '[YEAR]', '[YEAR]', '[YEAR]', 'Today']);
  expect(list.map((e) => e.open)).toEqual([false, true, true, true, false]);
  expect(list[0]!.text).toContain('Bhanudas B. Madekar');
});

test('publication: unverified, unsourced and bracketed entries are dropped', () => {
  const list = timelineEntries(
    [...milestones, real(1990), real(1980), real(1970, { source: '' }), real(1975, { title: '[X]' }), real(0)], firm, false);
  expect(list.map((e) => e.year)).toEqual(['1963', '1980', '1990', 'Today']);
  expect(list[0]!.text).toBeUndefined();
});

test('publication: an approved founder name is filled in', () => {
  const list = timelineEntries([], { ...firm, status: 'approved', founder: { name: 'A B' } }, false);
  expect(list[0]!.text).toBe('By Advocate A B.');
});

test('never more than six', () => {
  expect(timelineEntries([1, 2, 3, 4, 5, 6].map((n) => real(1970 + n)), firm, false)).toHaveLength(6);
});
