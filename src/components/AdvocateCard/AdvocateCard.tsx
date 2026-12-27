import Link from 'next/link';
import { copy } from '@/content/copy';
import type { Advocate } from '@/content/types';
import { visible } from '@/lib/visible';
import { Portrait } from './Portrait';

export function AdvocateCard({ advocate }: { advocate: Advocate }) {
  const { slug, name, portrait } = advocate;
  const nameId = `advocate-${slug}`;
  return (
    <div className="ac">
      <Portrait slug={slug} name={name} photo={portrait} sizes="(max-width: 699px) 118px, (max-width: 979px) 50vw, 300px" />
      <div className="flex flex-col items-start gap-2">
        <h3 id={nameId} className="serif">{name}</h3>
        <p className="text-muted">{copy.home.role}</p>
        {visible(advocate.otherRoles ?? []).map((role) => (<p key={role.title} className="text-muted">{role.title}</p>))}
        <Link href={`/advocates/${slug}`} className="lk min-w-11" aria-describedby={nameId}>
          <span>{copy.home.viewProfile}</span>
        </Link>
      </div>
    </div>
  );
}
