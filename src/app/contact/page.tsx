import type { Metadata } from 'next';
import { ContactCard } from '@/components/ContactCard/ContactCard';
import { FactTable, Frame } from '@/components/Ui/Ui';
import { copy } from '@/content/copy';
import { visiting } from '@/content/firm';
import { isVisible } from '@/lib/visible';

export const metadata: Metadata = { title: copy.contact.title, description: 'Contact details and chambers of Madekar & Company, Mumbai.', alternates: { canonical: '/contact' } };

export default function ContactPage() {
  const text = copy.contact;
  const showVisiting = isVisible(visiting);

  return (
    <>
      <div className="wrap pt-[clamp(38px,5.6vw,80px)] pb-[var(--section-padding)]">
        <h1 className="page-title">{text.title}</h1>
        <div className="mt-[clamp(24px,4vw,56px)]">
          <ContactCard />
        </div>
      </div>
      <section className="on-slate sec" aria-labelledby="visiting">
        <div className="wrap grid grid-cols-1 items-start gap-[clamp(28px,6vw,96px)] desktop:grid-cols-2">
          <div>
            <h2 id="visiting" className="section-title">
              {text.visitingTitle}
            </h2>
            {showVisiting ? (
              <div className="mt-6">
                <FactTable
                  rows={[
                    [text.station, visiting.station],
                    [text.access, visiting.access],
                    [text.visits, visiting.visits],
                  ]}
                />
              </div>
            ) : null}
            <h3 className="mt-9 font-bold">{text.beforeTitle}</h3>
            <p className="mt-3 text-graphite">{text.before}</p>
          </div>
          {showVisiting ? <Frame tone="map" label={text.locationPicture} className="aspect-[4/3] w-full" /> : null}
        </div>
      </section>
    </>
  );
}
