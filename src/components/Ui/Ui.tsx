import Link from 'next/link';
import type { ReactNode } from 'react';
import { isReview } from '@/lib/mode';

export function Arrow() {
  return (
    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
      <path d="M0 5H12M8 1L12 5L8 9" />
    </svg>
  );
}

export function TextLink({ href, children, arrow = true }: { href: string; children: ReactNode; arrow?: boolean }) {
  return (
    <Link href={href} className="lk">
      <span>{children}</span>
      {arrow ? <Arrow /> : null}
    </Link>
  );
}

export function ButtonLink({ href, children, solid = false }: { href: string; children: ReactNode; solid?: boolean }) {
  return (
    <Link href={href} className={solid ? 'btn solid' : 'btn'}>
      {children}
    </Link>
  );
}

/** "Proposed, to confirm" label. Review build only. */
export function ReviewTag({ children = 'Proposed, to confirm' }: { children?: ReactNode }) {
  return isReview() ? <span className="tag">{children}</span> : null;
}

/** Empty picture frame for a photograph the firm has not supplied. */
export function Frame({ label, className = '', tone = 'frame' }: { label: string; className?: string; tone?: 'frame' | 'map' }) {
  return (
    <div className={`frame ${tone === 'map' ? 'frame-map' : ''} ${className}`}>
      <span>{label}</span>
    </div>
  );
}

/** Page title with optional lead and gold rule (advocates, practice areas, legal, appointments). */
export function PageIntro({ title, lead }: { title: ReactNode; lead?: ReactNode }) {
  return (
    <div className="intro">
      <h1 className="page-title">{title}</h1>
      {lead ? <p className="intro-lead">{lead}</p> : null}
    </div>
  );
}

export function FactTable({ rows }: { rows: ReadonlyArray<readonly [string, ReactNode]> }) {
  return (
    <table className="pt">
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Monogram({ reversed = false, size = 48 }: { reversed?: boolean; size?: number }) {
  const ink = reversed ? '#F9F8F5' : '#10233A';
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path fill={ink} d="M4 44V23A19.9 19.9 0 0 1 14.04 5.72A18.7 18.7 0 0 1 24 15.43A18.7 18.7 0 0 1 33.96 5.72A19.9 19.9 0 0 1 44 23V44H39.6V23A15.5 15.5 0 0 0 32.6 10.04A15.5 15.5 0 0 0 25.6 23V24.5H22.4V23A15.5 15.5 0 0 0 15.4 10.04A15.5 15.5 0 0 0 8.4 23V44Z" />
      <path fill="#A58B61" d="M22.4 24.45H25.6V44H22.4Z" />
    </svg>
  );
}
