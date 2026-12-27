import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { IndiaGlobe } from '@/components/IndiaMap/IndiaGlobe';
import { FactTable } from '@/components/Ui/Ui';
import { resolveFlags } from '@/config/flags';
import { copy } from '@/content/copy';

export const metadata: Metadata = { title: copy.nationwide.title, description: 'Madekar & Company, Mumbai: legal services across India from a Mumbai base.', alternates: { canonical: '/nationwide-practice' } };

export default function NationwidePage() {
  if (!resolveFlags().nationwideContent) notFound();
  const text = copy.nationwide;

  return (
    <>
      <div className="on-navy">
        <div className="wrap s2 py-[clamp(36px,6vw,88px)]">
          <div>
            <h1 className="page-title">{text.title}</h1>
            <p className="mt-6 text-[20px] leading-[1.5]">{text.lead}</p>
            <p className="mt-6 max-w-[400px] text-[15px] opacity-80">{text.note}</p>
          </div>
          <IndiaGlobe />
        </div>
      </div>
      <section className="sec" aria-labelledby="in-brief">
        <div className="wrap s2 top">
          <h2 id="in-brief" className="section-title">
            {text.briefTitle}
          </h2>
          <div>
            <FactTable rows={text.facts} />
            <p className="mt-6 text-[15px] text-muted">{text.mapCredit}</p>
          </div>
        </div>
      </section>
    </>
  );
}
