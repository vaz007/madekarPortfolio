import type { Metadata } from 'next';
import { PageIntro } from '@/components/Ui/Ui';
import { copy } from '@/content/copy';
import { privacy } from '@/content/firm';
import { isReview } from '@/lib/mode';
import { isPlaceholder, isVisible } from '@/lib/visible';

export const metadata: Metadata = { title: copy.legal.title, description: 'Legal disclaimer and privacy notice of Madekar & Company, Mumbai.', alternates: { canonical: '/legal' } };

type Entry = readonly [string, string];

/** Publication drops any sentence that waits on an unapproved privacy detail. */
function privacyEntries(): Entry[] {
  const approved = isVisible(privacy);
  return copy.legal.privacy
    .filter(([, text]) => approved || !isPlaceholder(text))
    .map(([title, text]) => [title, text.replace('[PRIVACY CONTACT]', privacy.contact).replace('[RETENTION PERIOD]', privacy.retention)] as const);
}

function Section({ id, title, entries }: { id?: string; title: string; entries: readonly Entry[] }) {
  return (
    <section id={id} className="doc scroll-mt-28">
      <h2>{title}</h2>
      {entries.map(([heading, text]) => (
        <div key={heading} className="mt-7">
          <h3>{heading}</h3>
          <p className="mt-3 text-graphite">{text}</p>
        </div>
      ))}
    </section>
  );
}

export default function LegalPage() {
  return (
    <div className="wrap sec">
      <PageIntro title={copy.legal.title} lead={isReview() ? copy.legal.draftNote : undefined} />
      <div className="grid gap-x-[clamp(32px,7vw,100px)] gap-y-14 pt-[clamp(40px,7.4vw,112px)] desktop:grid-cols-2">
        <Section title={copy.legal.disclaimerTitle} entries={copy.legal.disclaimer} />
        <Section id="privacy" title={copy.legal.privacyTitle} entries={privacyEntries()} />
      </div>
    </div>
  );
}
