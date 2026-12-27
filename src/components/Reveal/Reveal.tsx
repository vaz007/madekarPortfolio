'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { loadMK } from '@/lib/mk';

/** Section headings reveal once on scroll. Headings already in view are left alone. */
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    let dead = false;
    let off: (() => void) | undefined;
    void loadMK().then((mk) => {
      const main = document.getElementById('main');
      if (dead || !mk || !main) return;
      main.querySelectorAll('h2').forEach((heading) => {
        if (heading.getBoundingClientRect().top > window.innerHeight) heading.setAttribute('data-head', '');
      });
      off = mk.reveal(main);
    });
    return () => {
      dead = true;
      off?.();
    };
  }, [pathname]);

  return null;
}
