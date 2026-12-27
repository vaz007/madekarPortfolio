import type { Advocate } from './types';

const advocate = (slug: string, name: string): Advocate => ({
  status: 'proposed',
  slug,
  name,
  biography: '[APPROVED BIOGRAPHY: 60 TO 90 WORDS, FACTUAL, IN THE THIRD PERSON]',
  areas: [],
  professionalQualifications: ['[PROFESSIONAL QUALIFICATIONS]'],
  academicQualifications: ['[ACADEMIC QUALIFICATIONS]'],
  enrolmentNumber: '[NUMBER]',
  enrolledOn: '[DATE]',
  originalBarCouncil: '[STATE BAR COUNCIL]',
  currentBarCouncil: '[STATE BAR COUNCIL]',
  barAssociation: '[BAR ASSOCIATION]',
  telephone: '[TELEPHONE]',
  email: '[EMAIL]',
  declarationSignedOn: '[SIGNED DECLARATION, DATE]',
});

export const advocates: Advocate[] = [
  advocate('mukund-madekar', 'Mukund Madekar'),
  { ...advocate('devika-madekar', 'Devika Madekar'), portrait: { src: '/images/devika-madekar.png', alt: 'Devika Madekar', source: 'Supplied by the project owner' }, otherRoles: [{ status: 'proposed', title: 'Co-founder, IndyLaw' }] },
];

/** Shown in the list summary (copy deck, "Advocate summary, open"). */
export const summaryPlaceholders = {
  biography: '[APPROVED BIOGRAPHY: ONE OR TWO FACTUAL SENTENCES]',
  areas: '[CONFIRMED PRACTICE AREAS]',
  qualifications: '[QUALIFICATIONS]',
} as const;
