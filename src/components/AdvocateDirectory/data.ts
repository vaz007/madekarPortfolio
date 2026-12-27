import { advocates, summaryPlaceholders } from '@/content/advocates';
import { practiceAreas } from '@/content/practice-areas';
import type { Advocate, Photo } from '@/content/types';
import { isPlaceholder, visible } from '@/lib/visible';

const NAMED_SLUGS = ['mukund-madekar', 'devika-madekar'];

export type DirectoryEntry = {
  slug: string; name: string; portrait?: Photo; otherRoles: string[];
  summary: { biography?: string; areas?: string; qualifications?: string };
};

/** Advocates that may have a page in this build, in the firm's order. */
export function listAdvocates(review: boolean, additional = false, all: readonly Advocate[] = advocates): Advocate[] {
  return visible(all, review).filter((a) => additional || NAMED_SLUGS.includes(a.slug));
}

/** A value fit to show: publication mode never shows bracketed or empty text. */
export function shown(value: string | undefined, review: boolean): string | undefined {
  return value && (review || !isPlaceholder(value)) ? value : undefined;
}

export function areaNames(advocate: Advocate, review: boolean): string {
  return visible(practiceAreas, review)
    .filter((area) => advocate.areas.includes(area.slug))
    .map((area) => area.name)
    .join(', ');
}

/** Only publishable strings are returned, so nothing held reaches the browser. */
export function toDirectoryEntry(advocate: Advocate, review: boolean): DirectoryEntry {
  const { slug, name, portrait, biography } = advocate;
  const qualifications = [...advocate.professionalQualifications, ...advocate.academicQualifications]
    .filter((q) => !isPlaceholder(q))
    .join(', ');
  const orHeld = (value: string, held: string) => shown(value || held, review);
  return {
    slug, name, portrait,
    otherRoles: visible(advocate.otherRoles ?? [], review).map((role) => role.title),
    summary: {
      biography: orHeld(biography && !isPlaceholder(biography) ? biography : '', summaryPlaceholders.biography),
      areas: orHeld(areaNames(advocate, review), summaryPlaceholders.areas),
      qualifications: orHeld(qualifications, summaryPlaceholders.qualifications),
    },
  };
}
