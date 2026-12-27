import type { PracticeArea } from './types';

// Every area is proposed. Set status to 'approved' only on the firm's written confirmation.
export const practiceAreas: PracticeArea[] = [
  { slug: 'civil-litigation', name: 'Civil Litigation', window: 'civil-litigation', status: 'proposed' },
  { slug: 'commercial-litigation', name: 'Commercial Litigation', window: 'commercial-litigation', status: 'proposed' },
  { slug: 'property-and-real-estate-disputes', name: 'Property and Real Estate Disputes', window: 'property-and-real-estate-disputes', status: 'proposed' },
  { slug: 'contractual-disputes', name: 'Contractual Disputes', window: 'contractual-disputes', status: 'proposed' },
  { slug: 'arbitration-and-dispute-resolution', name: 'Arbitration and Dispute Resolution', window: 'arbitration-and-dispute-resolution', status: 'proposed' },
  { slug: 'testamentary-and-succession-matters', name: 'Testamentary and Succession Matters', window: 'testamentary-and-succession-matters', status: 'proposed' },
  { slug: 'injunctions-and-interim-relief', name: 'Injunctions and Interim Relief', window: 'injunctions-and-interim-relief', status: 'proposed' },
  { slug: 'civil-appeals-and-revisions', name: 'Civil Appeals and Revisions', window: 'civil-appeals-and-revisions', status: 'proposed' },
  { slug: 'writ-proceedings', name: 'Writ Proceedings', window: 'writ-proceedings', status: 'proposed' },
  { slug: 'execution-proceedings', name: 'Execution Proceedings', window: 'execution-proceedings', status: 'proposed' },
];

/** The five shown on Home, as drawn in the previews and listed in the copy deck. */
export const homeAreaSlugs: PracticeArea['slug'][] = [
  'civil-litigation',
  'commercial-litigation',
  'property-and-real-estate-disputes',
  'arbitration-and-dispute-resolution',
  'testamentary-and-succession-matters',
];
