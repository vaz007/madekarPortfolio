import { ReviewTag, TextLink } from '@/components/Ui/Ui';
import { dpdp } from '@/content/dpdp';
import { isVisible } from '@/lib/visible';
import { DpdpAreas } from './DpdpServices';

export function DpdpHome() {
  if (!isVisible(dpdp)) return null;
  return (
    <section className="sec on-slate">
      <div className="wrap flex flex-col items-start gap-6">
        <h2 className="section-title">{dpdp.title}</h2>
        {dpdp.status === 'approved' ? null : <ReviewTag />}
        <p className="max-w-[640px]">{dpdp.services}</p>
        <div className="w-full"><DpdpAreas /></div>
        <TextLink href="/data-protection">{dpdp.servicesTitle}</TextLink>
      </div>
    </section>
  );
}
