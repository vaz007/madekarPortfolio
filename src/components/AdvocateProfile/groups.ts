import { areaNames, shown } from '@/components/AdvocateDirectory/data';
import { copy } from '@/content/copy';
import type { Advocate } from '@/content/types';

export type FactGroup = { heading: string; rows: [label: string, value: string][] };

/** The four fact groups. Rows without a publishable value, then empty groups, are dropped. */
export function factGroups(advocate: Advocate, review: boolean): FactGroup[] {
  const { areas, qualifications, enrolment, membership } = copy.profile;
  const list = (values: string[]) => values.map((v) => shown(v, review)).filter(Boolean).join(', ');
  const groups: { heading: string; rows: [string, string | undefined][] }[] = [
    { heading: areas.heading, rows: [[areas.label, areaNames(advocate, review) || shown(areas.placeholder, review)]] },
    {
      heading: qualifications.heading,
      rows: [
        [qualifications.professional, list(advocate.professionalQualifications)],
        [qualifications.academic, list(advocate.academicQualifications)],
      ],
    },
    {
      heading: enrolment.heading,
      rows: [
        [enrolment.number, list([advocate.enrolmentNumber, advocate.enrolledOn])],
        [enrolment.original, shown(advocate.originalBarCouncil, review)],
        [enrolment.current, shown(advocate.currentBarCouncil, review)],
      ],
    },
    { heading: membership.heading, rows: [[membership.bar, shown(advocate.barAssociation, review)]] },
  ];
  return groups
    .map(({ heading, rows }) => ({ heading, rows: rows.filter((row): row is [string, string] => Boolean(row[1])) }))
    .filter((group) => group.rows.length > 0);
}
