import type { Flags } from '@/config/flags';

export type NavItem = { href: string; label: string; hasMenu?: boolean };

export const hasAppointments = (f: Flags) => f.publicAppointments || f.inviteAppointments;

/** Header links, in preview order. Appointments is drawn as a button by the header. */
export function headerNav(f: Flags): NavItem[] {
  return [
    { href: '/about', label: 'About' },
    { href: '/advocates', label: 'Our Advocates' },
    { href: '/practice-areas', label: 'Practice Areas', hasMenu: true },
    ...(f.nationwideContent ? [{ href: '/nationwide-practice', label: 'Nationwide Practice' }] : []),
    { href: '/contact', label: 'Contact' },
  ];
}

export function footerNav(f: Flags): NavItem[] {
  return [
    ...headerNav(f).map(({ href, label }) => ({ href, label })),
    ...(hasAppointments(f) ? [{ href: '/appointments', label: 'Appointments' }] : []),
    { href: '/legal', label: 'Legal disclaimer' },
    { href: '/legal#privacy', label: 'Privacy notice' },
  ];
}
