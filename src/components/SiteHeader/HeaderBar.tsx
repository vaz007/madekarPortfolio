'use client';

import { AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type FocusEvent, type MouseEvent } from 'react';
import { Monogram } from '@/components/Ui/Ui';
import { copy } from '@/content/copy';
import type { NavItem } from '@/lib/nav';
import { currentFor } from './current';
import { MegaMenu, type AreaLink } from './MegaMenu';
import { MobileSheet } from './MobileSheet';

type Props = { links: NavItem[]; areas: AreaLink[]; appointments: boolean; wide: boolean };
type Open = 'mega' | 'sheet' | null;

const APPOINTMENTS = { href: '/appointments', label: 'Appointments' };

export function HeaderBar({ links, areas, appointments, wide }: Props) {
  const pathname = usePathname();
  const [state, setState] = useState<{ open: Open; path: string }>({ open: null, path: pathname });
  // A route change closes any menu.
  if (state.path !== pathname) setState({ open: null, path: pathname });
  const open = state.path === pathname ? state.open : null;

  const header = useRef<HTMLElement>(null);
  const areasButton = useRef<HTMLButtonElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const close = () => setState({ open: null, path: pathname });
  const toggle = (name: Exclude<Open, null>) => setState({ open: open === name ? null : name, path: pathname });

  useEffect(() => {
    if (!open) return;
    const shut = () => setState((s) => ({ ...s, open: null }));
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      shut();
      (open === 'mega' ? areasButton : burger).current?.focus();
    };
    const onPointer = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) shut();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  // Tabbing out closes the menu so it never covers the focused control.
  const onBlur = (event: FocusEvent) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
  };
  // Also covers a link to the page already shown.
  const onClick = (event: MouseEvent) => {
    if ((event.target as Element).closest('a')) close();
  };

  return (
    <header ref={header} onBlur={onBlur} onClick={onClick} className={`sticky top-0 z-40 border-b border-line bg-ivory${wide ? ' xl' : ''}`}>
      <div className="wrap hbar flex items-center justify-between gap-4">
        <Link href="/" className="flex min-h-11 items-center gap-3">
          <Monogram size={44} />
          <span className="flex flex-col">
            <span className="wm serif text-[26px] leading-[1.1] whitespace-nowrap">{copy.brand.name}</span>
            <span className="text-[13px] font-bold leading-[1.3]">{copy.brand.est}</span>
          </span>
        </Link>
        <nav aria-label="Primary" className="dnav">
          <ul className="contents">
            {links.map((link) => (
              <li key={link.href}>
                {link.hasMenu ? (
                  <>
                    <button ref={areasButton} type="button" className="nv" aria-expanded={open === 'mega'} aria-controls="practice-menu" aria-current={currentFor(pathname, link.href) ? 'true' : undefined} onClick={() => toggle('mega')}>
                      {link.label}
                      <svg width="10" height="7" viewBox="0 0 10 7" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" focusable="false">
                        <path d="M1 1.5L5 5.5L9 1.5" />
                      </svg>
                    </button>
                    <AnimatePresence>{open === 'mega' ? <MegaMenu areas={areas} pathname={pathname} /> : null}</AnimatePresence>
                  </>
                ) : (
                  <Link href={link.href} className="nv" aria-current={currentFor(pathname, link.href)}>{link.label}</Link>
                )}
              </li>
            ))}
          </ul>
          {appointments ? (
            <Link href={APPOINTMENTS.href} className="btn solid" aria-current={currentFor(pathname, APPOINTMENTS.href)}>{APPOINTMENTS.label}</Link>
          ) : null}
        </nav>
        <button ref={burger} type="button" className="burger -mr-2.5 size-11 items-center justify-center" aria-label="Menu" aria-expanded={open === 'sheet'} aria-controls="mobile-menu" onClick={() => toggle('sheet')}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
            <path d={open === 'sheet' ? 'M4 4L20 20M20 4L4 20' : 'M2 8H22M2 16H22'} />
          </svg>
        </button>
      </div>
      <AnimatePresence>
        {open === 'sheet' ? <MobileSheet links={appointments ? [...links, APPOINTMENTS] : links} pathname={pathname} /> : null}
      </AnimatePresence>
    </header>
  );
}
