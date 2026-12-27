'use client';

import * as m from 'motion/react-m';
import Link from 'next/link';
import { useState } from 'react';
import { WindowArt } from '@/components/WindowArt/WindowArt';
import { copy } from '@/content/copy';
import type { PracticeAreaSlug } from '@/content/types';
import { currentFor } from './current';
import { useMenuMotion } from './useMenuMotion';

export type AreaLink = { slug: PracticeAreaSlug; name: string };

export function MegaMenu({ areas, pathname }: { areas: AreaLink[]; pathname: string }) {
  const motion = useMenuMotion();
  const [active, setActive] = useState<PracticeAreaSlug | undefined>(areas[0]?.slug);
  return (
    <m.div id="practice-menu" className="mega absolute inset-x-0 top-full max-h-[calc(100dvh-85px)] overflow-y-auto border-t border-line bg-white shadow-card" {...motion.panel}>
      <div className="wrap grid grid-cols-[minmax(0,280px)_minmax(0,1fr)_minmax(0,190px)] gap-x-10 pt-10 pb-10 min-[1240px]:gap-x-12">
        <div className="flex flex-col items-start gap-4">
          <p className="serif text-[34px] leading-[1.1]">{copy.menu.title}</p>
          <p className="max-w-[270px] text-[15px] leading-[1.6] text-muted">{copy.menu.intro}</p>
          <Link href="/practice-areas" className="lk" aria-current={currentFor(pathname, '/practice-areas') === 'page' ? 'page' : undefined}>
            <span>{copy.menu.directory}</span>
          </Link>
        </div>
        <ul className="grid grid-cols-2 content-start items-start gap-x-10">
          {areas.map((area, index) => {
            const href = `/practice-areas/${area.slug}`;
            return (
              <m.li key={area.slug} {...motion.item(index)}>
                <Link href={href} className="ml" aria-current={currentFor(pathname, href)} onMouseEnter={() => setActive(area.slug)} onFocus={() => setActive(area.slug)}>
                  {area.name}
                </Link>
              </m.li>
            );
          })}
        </ul>
        <div className="flex justify-center">
          {active ? (
            <div data-art={active} className="w-[134px] max-w-full">
              <WindowArt id={active} className="h-auto w-full" />
            </div>
          ) : null}
        </div>
      </div>
    </m.div>
  );
}
