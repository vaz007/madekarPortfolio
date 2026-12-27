import Link from 'next/link';
import { Portrait } from '@/components/AdvocateCard/Portrait';
import { shown } from '@/components/AdvocateDirectory/data';
import { Arrow, TextLink } from '@/components/Ui/Ui';
import { copy } from '@/content/copy';
import type { Advocate } from '@/content/types';
import { visible } from '@/lib/visible';
import { ContactDetails } from './ContactDetails';
import { factGroups } from './groups';

type Props = { advocate: Advocate; others: Advocate[]; review: boolean };

export function AdvocateProfile({ advocate, others, review }: Props) {
  const { slug, name, portrait } = advocate;
  const biography = shown(advocate.biography, review);
  const signed = shown(advocate.declarationSignedOn, review);
  const groups = factGroups(advocate, review);
  return (
    <>
      <div className="wrap pt-[clamp(20px,3.8vw,56px)] pb-[clamp(36px,6vw,86px)]">
        <TextLink href="/advocates" arrow={false}>{copy.profile.back}</TextLink>
        <div className="pf mt-[clamp(16px,2vw,28px)]">
          <Portrait slug={slug} name={name} photo={portrait} sizes="(max-width: 699px) 100vw, 40vw" priority />
          <div className="flex flex-col gap-8">
            <div className="border-b border-gold pb-8">
              <h1 className="page-title">{name}</h1>
              <p className="mt-3 text-[20px] text-muted">{copy.profile.role}</p>
              {visible(advocate.otherRoles ?? []).map((other) => (
                <p key={other.title} className="mt-3 text-[20px] text-muted">{other.title}</p>
              ))}
            </div>
            {biography ? <p className="max-w-[580px] text-[20px] leading-normal text-graphite">{biography}</p> : null}
            <ContactDetails advocate={advocate} review={review} />
          </div>
        </div>
      </div>

      {groups.length || signed ? (
        <div className="on-slate sec">
          <div className="wrap">
            <div className="g4">
              {groups.map((group) => (
                <section key={group.heading} className="fact">
                  <h2 className="text-[28px] leading-tight">{group.heading}</h2>
                  <dl className="flex flex-col gap-3.5">
                    {group.rows.map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </div>
            {signed ? <p className="mt-12 text-[15px] text-muted">{`${copy.profile.declaration} ${signed}`}</p> : null}
          </div>
        </div>
      ) : null}

      {others.map((other) => (
        <div key={other.slug} className="wrap flex flex-wrap items-center justify-between gap-4 py-11">
          <p className="serif text-[clamp(28px,2.6vw,34px)]">{other.name}</p>
          <Link href={`/advocates/${other.slug}`} className="lk">
            <span>{copy.profile.viewProfile}</span>
            <Arrow />
          </Link>
        </div>
      ))}
    </>
  );
}
