// Digital Personal Data Protection. Added at the owner's request; not in the copy deck.
// The description of the law is general information. The description of the firm's work is a
// DRAFT that the advocates must confirm: nothing here is approved.
import type { Review } from './types';

export const dpdp: Review & {
  title: string; lead: string; law: string; servicesTitle: string; services: string;
  areas: { name: string; text: string }[]; datesTitle: string; dates: { when: string; what: string }[];
} = {
  status: 'proposed',
  title: 'Specialisation in the DPDP Act',
  lead: 'Advice and dispute work under the Digital Personal Data Protection Act, 2023.',
  law: 'The Act governs the processing of digital personal data in India, including processing outside India connected with offering goods or services to people in India. It sets duties for organisations that decide why and how data is processed, gives individuals rights over their data, and creates the Data Protection Board of India. The Digital Personal Data Protection Rules, 2025 bring these provisions into force in phases.',
  servicesTitle: 'How legal services are provided across the Act',
  services: 'Work under the Act runs from preparation to dispute. It starts with understanding what personal data an organisation holds and why, then moves to the notices, consent records and contracts the law expects. It continues with handling requests from individuals and responding to a personal data breach, and, where matters are contested, with proceedings before the Data Protection Board and appeals to the Telecom Disputes Settlement and Appellate Tribunal.',
  areas: [
    { name: 'Readiness review', text: 'Mapping the personal data held, the purpose of each use and the gaps against the Act and Rules.' },
    { name: 'Notices and consent', text: 'Privacy notices, consent requests, withdrawal of consent and records of both.' },
    { name: 'Contracts', text: 'Terms with data processors, vendors and group companies, including transfers of data.' },
    { name: 'Rights and grievances', text: 'Procedures for access, correction, erasure, nomination and grievance redressal.' },
    { name: 'Breach response', text: 'Assessment and intimation to the Board and to affected individuals.' },
    { name: 'Proceedings', text: 'Representation before the Data Protection Board and in appeals.' },
  ],
  datesTitle: 'When the provisions apply',
  dates: [
    { when: 'November 2025', what: 'Rules notified. Provisions setting up the Data Protection Board apply.' },
    { when: 'November 2026', what: 'Provisions for registration of Consent Managers apply.' },
    { when: 'May 2027', what: 'Most duties on organisations and rights of individuals apply.' },
  ],
};
