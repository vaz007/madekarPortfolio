'use client';

import * as m from 'motion/react-m';
import Link from 'next/link';
import { copy } from '@/content/copy';
import type { NavItem } from '@/lib/nav';
import { currentFor } from './current';
import { useMenuMotion } from './useMenuMotion';

export function MobileSheet({ links, pathname }: { links: NavItem[]; pathname: string }) {
  const motion = useMenuMotion();
  return (
    <m.div id="mobile-menu" className="msheet on-navy absolute inset-x-0 top-full h-[calc(100dvh-73px)] tablet:h-[calc(100dvh-85px)] overflow-y-auto overscroll-contain" {...motion.panel}>
      <nav aria-label="Menu" className="wrap pt-5 pb-10">
        <ul>
          {links.map((link, index) => (
            <m.li key={link.href} className="border-b border-ivory/20" {...motion.item(index)}>
              <Link href={link.href} className="serif flex min-h-[67px] items-center text-[32px] leading-[1.2]" aria-current={currentFor(pathname, link.href)}>
                {link.label}
              </Link>
            </m.li>
          ))}
        </ul>
        <p className="mt-7 text-[15px] leading-[1.55] opacity-80">{copy.mobileMenu.note}</p>
      </nav>
    </m.div>
  );
}
