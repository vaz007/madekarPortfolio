import Image from 'next/image';
import { Frame } from '@/components/Ui/Ui';
import { copy } from '@/content/copy';
import type { Firm } from '@/content/types';
import { isPlaceholder } from '@/lib/visible';

/** Portrait, caption and founding history. The portrait column is hidden in publication until one is supplied. */
export function Founder({ firm, review }: { firm: Firm; review: boolean }) {
  const { name, portrait, history } = firm.founder;
  const heading = copy.about.founderHeading.replace('[FOUNDER’S FULL NAME]', name);
  if (!review && isPlaceholder(heading)) return null;
  const caption = portrait ? [portrait.taken, portrait.source].filter(Boolean).join(', ') : copy.about.photoSource;
  const hasPortraitColumn = Boolean(portrait) || review;
  return (
    <div className="wrap sec">
      <div className={hasPortraitColumn ? 's2 top' : undefined}>
        {hasPortraitColumn ? (
          <figure>
            <div className="relative aspect-[4/5] w-full">
              {portrait ? (
                <Image src={portrait.src} alt={portrait.alt} fill sizes="(max-width: 979px) 100vw, 40vw" className="object-cover" />
              ) : (
                <Frame label={copy.about.founderPicture} className="h-full w-full" />
              )}
            </div>
            {review || !isPlaceholder(caption) ? <figcaption className="mt-3 text-[14px] text-muted">{caption}</figcaption> : null}
          </figure>
        ) : null}
        <div>
          <h2 className="section-title">{heading}</h2>
          <p className="mt-3 text-muted">{copy.about.founderRelation}</p>
          {history && (review || !isPlaceholder(history)) ? (
            <p className="mt-6 border-t border-gold pt-6 text-graphite">{history}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
