import { shown } from '@/components/AdvocateDirectory/data';
import { copy } from '@/content/copy';
import type { Advocate } from '@/content/types';
import { isPlaceholder } from '@/lib/visible';

export function ContactDetails({ advocate, review }: { advocate: Advocate; review: boolean }) {
  const items = [
    { label: copy.profile.telephone, value: shown(advocate.telephone, review), href: `tel:${advocate.telephone.replace(/[^+\d]/g, '')}` },
    { label: copy.profile.email, value: shown(advocate.email, review), href: `mailto:${advocate.email}` },
  ].filter((item) => item.value);
  if (!items.length) return null;
  return (
    <dl className="flex flex-wrap gap-x-12 gap-y-4">
      {items.map(({ label, value, href }) => (
        <div key={label}>
          <dt className="text-[14px] text-muted">{label}</dt>
          <dd className="font-semibold [overflow-wrap:anywhere]">
            {isPlaceholder(value!) ? value : <a href={href} className="inline-flex min-h-11 min-w-11 items-center">{value}</a>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
