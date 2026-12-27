import type { Metadata } from 'next';
import { AdvocateCard } from '@/components/AdvocateCard/AdvocateCard';
import { ContactCard } from '@/components/ContactCard/ContactCard';
import { HeritageIntro } from '@/components/HeritageIntro/HeritageIntro';
import { Hero } from '@/components/Hero/Hero';
import { DpdpHome } from '@/components/Dpdp/DpdpHome';
import { IndiaGlobe } from '@/components/IndiaMap/IndiaGlobe';
import { PracticeWindow } from '@/components/PracticeWindow/PracticeWindow';
import { ButtonLink, TextLink } from '@/components/Ui/Ui';
import { resolveFlags } from '@/config/flags';
import { advocates } from '@/content/advocates';
import { copy } from '@/content/copy';
import { homeAreaSlugs, practiceAreas } from '@/content/practice-areas';
import { visible } from '@/lib/visible';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const HEADING_SPACE = 'mb-[clamp(28px,4vw,56px)]';

function Advocates() {
  const entries = visible(advocates);
  if (entries.length === 0) return null;
  return (
    <section className="sec bg-white">
      <div className="wrap">
        <h2 className={`section-title ${HEADING_SPACE}`}>{copy.home.advocatesTitle}</h2>
        <div className="a2">
          {entries.map((advocate) => (
            <AdvocateCard key={advocate.slug} advocate={advocate} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Areas() {
  const entries = visible(practiceAreas.filter((area) => homeAreaSlugs.includes(area.slug)));
  if (entries.length === 0) return null;
  return (
    <section className="sec on-slate">
      <div className="wrap">
        <div className={`flex flex-wrap items-end justify-between gap-x-8 gap-y-2 ${HEADING_SPACE}`}>
          <h2 className="section-title">{copy.home.areasTitle}</h2>
          <TextLink href="/practice-areas">{copy.home.directory}</TextLink>
        </div>
        <ul className="w5">
          {entries.map((area) => (
            <li key={area.slug}>
              <PracticeWindow area={area} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function MapSection() {
  return (
    <section className="sec on-navy">
      <div className="wrap s2">
        <div className="flex flex-col items-start gap-5">
          <h2 className="section-title">{copy.home.mapTitle}</h2>
          <p className="max-w-[460px] text-[15px] opacity-90">{copy.home.mapNote}</p>
          <TextLink href="/nationwide-practice">{copy.home.nationwideLink}</TextLink>
        </div>
        <IndiaGlobe />
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <HeritageIntro />
      <Advocates />
      <Areas />
      <DpdpHome />
      {resolveFlags().nationwideContent ? <MapSection /> : null}
      <section className="sec">
        <div className="wrap s2">
          <div className="flex flex-col items-start gap-5">
            <h2 className="section-title">{copy.home.contactTitle}</h2>
            <p className="max-w-[460px]">{copy.home.contactNote}</p>
            <ButtonLink href="/contact" solid>
              {copy.home.visitingLink}
            </ButtonLink>
          </div>
          <ContactCard />
        </div>
      </section>
    </>
  );
}
