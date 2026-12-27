'use client';

import Link from 'next/link';
import { useRef, type ReactNode } from 'react';
import { EASE_STANDARD, WINDOW } from '@/lib/motion';

function redraw(link: HTMLElement) {
  link.querySelectorAll('path').forEach((path, index) => {
    path.setAttribute('pathLength', '1');
    path.animate?.(
      [
        { strokeDasharray: '1 1', strokeDashoffset: 1 },
        { strokeDasharray: '1 1', strokeDashoffset: 0 },
      ],
      {
        duration: WINDOW.duration * 1000,
        delay: index * WINDOW.stagger * 1000,
        easing: `cubic-bezier(${EASE_STANDARD.join(',')})`,
        fill: 'backwards',
      },
    );
  });
}

/** A link whose drawing traces itself again on hover or focus. */
export function RedrawLink({ href, children }: { href: string; children: ReactNode }) {
  const last = useRef(-Infinity);
  const onReach = ({ currentTarget }: { currentTarget: HTMLElement }) => {
    const now = performance.now();
    if (now - last.current < WINDOW.cooldownMs) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    last.current = now;
    redraw(currentTarget);
  };

  return (
    <Link href={href} className="pw" onPointerEnter={onReach} onFocus={onReach}>
      {children}
    </Link>
  );
}
