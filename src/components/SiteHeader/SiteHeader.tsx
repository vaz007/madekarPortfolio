import { copy } from '@/content/copy';
import { practiceAreas } from '@/content/practice-areas';
import { resolveFlags } from '@/config/flags';
import { hasAppointments, headerNav } from '@/lib/nav';
import { visible } from '@/lib/visible';
import { HeaderBar } from './HeaderBar';

export function SiteHeader() {
  const flags = resolveFlags();
  const appointments = hasAppointments(flags);
  const links = [
    ...headerNav(flags),
    ...(flags.legalInsights ? [{ href: '/insights', label: copy.insights.title }] : []),
  ];
  const areas = visible(practiceAreas).map(({ slug, name }) => ({ slug, name }));
  return <HeaderBar links={links} areas={areas} appointments={appointments} wide={appointments || flags.legalInsights} />;
}
