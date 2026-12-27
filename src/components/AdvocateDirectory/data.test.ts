import { advocates } from '@/content/advocates';
import type { Advocate } from '@/content/types';
import { listAdvocates, toDirectoryEntry } from './data';

const base = advocates[0]!;
const approved: Advocate = { ...base, status: 'approved' };

test('review mode lists both named advocates; publication lists none while unapproved', () => {
  expect(listAdvocates(true).map((a) => a.slug)).toEqual(['mukund-madekar', 'devika-madekar']);
  expect(listAdvocates(false)).toEqual([]);
});

test('extra profiles appear only with the additionalProfiles flag', () => {
  const all = [approved, { ...approved, slug: 'third', name: 'Third' }];
  expect(listAdvocates(false, false, all).map((a) => a.slug)).toEqual(['mukund-madekar']);
  expect(listAdvocates(false, true, all).map((a) => a.slug)).toEqual(['mukund-madekar', 'third']);
});

test('review summary uses the copy deck placeholders', () => {
  expect(toDirectoryEntry(base, true).summary).toEqual({
    biography: '[APPROVED BIOGRAPHY: ONE OR TWO FACTUAL SENTENCES]',
    areas: '[CONFIRMED PRACTICE AREAS]',
    qualifications: '[QUALIFICATIONS]',
  });
});

test('publication summary never carries bracketed text', () => {
  expect(JSON.stringify(toDirectoryEntry(approved, false))).not.toContain('[APPROVED');
  expect(toDirectoryEntry(approved, false).summary).toEqual({ biography: undefined, areas: undefined, qualifications: undefined });
});

test('real values replace placeholders', () => {
  const real: Advocate = { ...approved, biography: 'Bio.', areas: ['civil-litigation'], professionalQualifications: ['LL.B'], academicQualifications: ['B.A.'] };
  expect(toDirectoryEntry(real, true).summary).toEqual({ biography: 'Bio.', areas: 'Civil Litigation', qualifications: 'LL.B, B.A.' });
  // the area itself is still proposed, so publication drops it
  expect(toDirectoryEntry(real, false).summary.areas).toBeUndefined();
});
