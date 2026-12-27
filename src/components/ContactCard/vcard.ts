import type { Person } from './CardStage';

const escape = (value: string) => value.replace(/([\\;,])/g, '\\$1').replace(/\n/g, '\\n');

/** Placeholders are never written into a saved contact. */
export function toVCard(person: Person, organisation: string): string {
  const real = person.rows.filter((row) => !row.value.includes('['));
  const find = (label: string) => real.find((row) => row.label.toLowerCase().includes(label))?.value;
  const telephone = find('telephone');
  const email = find('email');
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escape(person.name)}`,
    `ORG:${escape(organisation)}`,
    ...person.roles.map((role) => `TITLE:${escape(role)}`),
    ...(telephone ? [`TEL;TYPE=WORK:${escape(telephone)}`] : []),
    ...(email ? [`EMAIL;TYPE=WORK:${escape(email)}`] : []),
    'ADR;TYPE=WORK:;;;Mumbai;Maharashtra;;India',
    'END:VCARD',
  ].join('\r\n');
}
