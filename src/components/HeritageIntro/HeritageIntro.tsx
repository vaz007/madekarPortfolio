import { Frame, TextLink } from '@/components/Ui/Ui';
import { copy } from '@/content/copy';
import { firm } from '@/content/firm';
import type { Firm } from '@/content/types';
import { isReview } from '@/lib/mode';
import { isPlaceholder, isVisible } from '@/lib/visible';

const NAME = '[FOUNDER’S FULL NAME]';

/** Founding year, sentence and founder's portrait. Founder wording waits for the firm's approval. */
export function HeritageIntro({ entry = firm }: { entry?: Firm }) {
  const review = isReview();
  const named = isVisible(entry) && (review || !isPlaceholder(entry.founder.name));
  const fill = (text: string) => text.replace(NAME, entry.founder.name);
  const { portrait } = entry.founder;
  const showPortrait = named && (review || portrait !== undefined);

  return (
    <section className="sec">
      <div className={showPortrait ? 'wrap hg' : 'wrap'}>
        <div>
          <h2 className="section-title">
            {copy.home.establishedIn} <span className="yr mt-4">{copy.home.year}</span>
          </h2>
          <div className="mt-[clamp(24px,3vw,44px)] flex flex-col items-start gap-4 border-t border-gold pt-6">
            {named ? <p className="intro-lead">{fill(copy.home.heritage)}</p> : null}
            <TextLink href="/about">{copy.home.historyLink}</TextLink>
          </div>
        </div>
        {showPortrait ? (
          <figure className="pt4">
            {portrait ? (
              <img src={portrait.src} alt={portrait.alt} className="aspect-[4/5] w-full object-cover" />
            ) : (
              <Frame label={copy.home.founderPicture} className="aspect-[4/5]" />
            )}
            <figcaption className="mt-3 text-[14px] text-muted">{fill(copy.home.founderCaption)}</figcaption>
          </figure>
        ) : null}
      </div>
    </section>
  );
}
