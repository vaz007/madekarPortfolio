'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Portrait } from '@/components/AdvocateCard/Portrait';
import { copy } from '@/content/copy';
import type { DirectoryEntry } from './data';
import { AdvocateSummary } from './AdvocateSummary';

export function AdvocateDirectory({ advocates }: { advocates: DirectoryEntry[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const lastOpen = useRef<string | null>(null);
  const triggers = useRef(new Map<string, HTMLButtonElement>());

  useEffect(() => {
    if (open) {
      lastOpen.current = open;
      const onKey = (event: KeyboardEvent) => {
        if (event.key === 'Escape' && !event.defaultPrevented) setOpen(null);
      };
      document.addEventListener('keydown', onKey);
      return () => document.removeEventListener('keydown', onKey);
    }
    if (lastOpen.current) triggers.current.get(lastOpen.current)?.focus();
    return undefined;
  }, [open]);

  return (
    <ul className="a2">
      {advocates.map((advocate) =>
        advocate.slug === open ? (
          <AdvocateSummary key={advocate.slug} advocate={advocate} onClose={() => setOpen(null)} />
        ) : (
          <li key={advocate.slug} className="flex flex-col">
            <Portrait slug={advocate.slug} name={advocate.name} photo={advocate.portrait} sizes="(max-width: 699px) 100vw, 50vw" />
            <div className="mt-5 border-t border-gold pt-5">
              <h2 className="text-[clamp(30px,3.4vw,48px)] leading-[1.12]">{advocate.name}</h2>
              <p className="text-muted">{copy.advocates.role}</p>
              {advocate.otherRoles.map((title) => (<p key={title} className="text-muted">{title}</p>))}
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="btn"
                  ref={(node) => {
                    if (node) triggers.current.set(advocate.slug, node);
                  }}
                  onClick={() => setOpen(advocate.slug)}
                >
                  {copy.advocates.showSummary}
                </button>
                <Link href={`/advocates/${advocate.slug}`} className="btn solid">{copy.advocates.fullProfile}</Link>
              </div>
            </div>
          </li>
        ),
      )}
    </ul>
  );
}
