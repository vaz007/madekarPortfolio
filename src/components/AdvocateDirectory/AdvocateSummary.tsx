'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { Portrait } from '@/components/AdvocateCard/Portrait';
import { copy } from '@/content/copy';
import type { DirectoryEntry } from './data';

/** Keeps the heading clear of the sticky header and comfortably on screen. */
const TOP_LIMIT = 100;
const BOTTOM_ROOM = 320;

export function AdvocateSummary({ advocate, onClose }: { advocate: DirectoryEntry; onClose: () => void }) {
  const item = useRef<HTMLLIElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const { slug, name, portrait, summary, otherRoles } = advocate;
  const facts = [
    [copy.summary.areas, summary.areas],
    [copy.summary.qualifications, summary.qualifications],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    const top = item.current?.getBoundingClientRect().top ?? TOP_LIMIT;
    if (top < TOP_LIMIT || top > window.innerHeight - BOTTOM_ROOM) {
      item.current?.scrollIntoView?.({ block: 'start', behavior: 'instant' });
    }
  }, []);

  return (
    <li ref={item} className="pf col-span-full scroll-mt-[100px]">
      <Portrait slug={slug} name={name} photo={portrait} sizes="(max-width: 699px) 100vw, 40vw" />
      <div className="flex flex-col items-start gap-6">
        <div>
          <h2 ref={heading} tabIndex={-1} className="text-[clamp(30px,3.4vw,48px)] leading-[1.12]">{name}</h2>
          <p className="text-muted">{copy.advocates.role}</p>
          {otherRoles.map((title) => (<p key={title} className="text-muted">{title}</p>))}
        </div>
        {summary.biography ? (
          <p className="w-full max-w-[620px] border-t border-gold pt-6 text-[20px] leading-normal text-graphite">{summary.biography}</p>
        ) : null}
        {facts.length ? (
          <dl className="fact w-full">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        <div className="flex flex-wrap gap-3">
          <button type="button" className="btn" onClick={onClose}>{copy.summary.close}</button>
          <Link href={`/advocates/${slug}`} className="btn solid">{copy.advocates.fullProfile}</Link>
        </div>
      </div>
    </li>
  );
}
