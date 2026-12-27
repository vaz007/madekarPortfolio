import type { Metadata } from 'next';
import { HeritageTimeline } from '@/components/HeritageTimeline/HeritageTimeline';
import { timelineEntries } from '@/components/HeritageTimeline/entries';
import { FactTable, Frame, PageIntro, TextLink } from '@/components/Ui/Ui';
import { resolveFlags } from '@/config/flags';
import { copy } from '@/content/copy';
import { firm } from '@/content/firm';
import { milestones } from '@/content/milestones';
import { isReview } from '@/lib/mode';
import { isPlaceholder, isVisible } from '@/lib/visible';
import { Founder } from './Founder';

export const metadata: Metadata = { title: copy.about.title, description: 'About Madekar & Company, Mumbai: a civil litigation and dispute resolution practice before the Bombay High Court.', alternates: { canonical: '/about' } };

export default function AboutPage() {
  const review = isReview();
  const flags = resolveFlags();
  const firmShown = isVisible(firm, review);
  const lead = copy.about.lead.replace('[FOUNDER’S FULL NAME]', firm.founder.name);
  const leadShown = review || (firmShown && !isPlaceholder(lead));
  return (
    <>
      <div className="wrap pt-[clamp(48px,5.4vw,80px)]">
        <PageIntro title={copy.about.title} lead={leadShown ? lead : undefined} />
      </div>
      {firmShown ? <Founder firm={firm} review={review} /> : null}
      {flags.heritageTimeline ? <HeritageTimeline items={timelineEntries(milestones, firm, review)} /> : null}
      {/* No historical photograph has been supplied, so publication leaves this out. */}
      {review ? (
        <figure className="wrap pt-[var(--section-padding)]">
          <Frame label={copy.about.chambersPicture} className="aspect-[21/9] w-full" />
          <figcaption className="mt-3 text-[14px] text-muted">{copy.about.chambersSource}</figcaption>
        </figure>
      ) : null}
      <div className="wrap sec">
        <div className="s2 top">
          <div className="flex flex-col items-start gap-4">
            <h2 className="section-title">{copy.about.todayTitle}</h2>
            <TextLink href="/advocates">{copy.about.advocatesLink}</TextLink>
          </div>
          <FactTable rows={copy.about.facts} />
        </div>
      </div>
    </>
  );
}
