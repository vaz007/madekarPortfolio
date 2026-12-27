import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DpdpAreas } from '@/components/Dpdp/DpdpServices';
import { ButtonLink, PageIntro, ReviewTag } from '@/components/Ui/Ui';
import { dpdp } from '@/content/dpdp';
import { isVisible } from '@/lib/visible';

export const metadata: Metadata = { title: 'Digital Personal Data Protection', description: 'The Digital Personal Data Protection Act, 2023: what it covers, when it applies and the related legal work.', alternates: { canonical: '/data-protection' } };

export default function DataProtectionPage() {
  if (!isVisible(dpdp)) notFound();
  return (
    <>
      <div className="wrap sec">
        <PageIntro title={dpdp.title} lead={dpdp.lead} />
        {dpdp.status === 'approved' ? null : <ReviewTag />}
        <p className="mt-8 max-w-[680px]">{dpdp.law}</p>
      </div>
      <section className="sec on-slate">
        <div className="wrap flex flex-col gap-6">
          <h2 className="section-title">{dpdp.servicesTitle}</h2>
          <p className="max-w-[680px]">{dpdp.services}</p>
          <DpdpAreas />
        </div>
      </section>
      <section className="sec">
        <div className="wrap s2 top">
          <h2 className="section-title">{dpdp.datesTitle}</h2>
          <div className="flex flex-col items-start gap-6">
            <ol className="w-full border-b border-line">
              {dpdp.dates.map((entry) => (
                <li key={entry.when} className="border-t border-line py-4">
                  <p className="font-semibold">{entry.when}</p>
                  <p>{entry.what}</p>
                </li>
              ))}
            </ol>
            <ButtonLink href="/contact" solid>Contact the firm</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
