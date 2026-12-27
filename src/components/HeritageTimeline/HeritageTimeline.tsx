'use client';

import { m, useInView, useReducedMotion } from 'motion/react';
import { useRef, type CSSProperties } from 'react';
import { copy } from '@/content/copy';
import { EASE_STANDARD, TIMELINE } from '@/lib/motion';
import type { TimelineEntry } from './entries';

const FIRST_MARKER_DELAY = 0.1;

/** The server renders the finished state. In view, once, the line grows and the markers settle. */
export function HeritageTimeline({ items }: { items: TimelineEntry[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, amount: TIMELINE.amount });
  const reduced = useReducedMotion();
  if (items.length < 2) return null;

  const play = inView && !reduced;
  // Below the desktop breakpoint the rule runs down the page.
  const vertical = play && window.matchMedia('(max-width: 979px)').matches;
  const ease = [...EASE_STANDARD] as [number, number, number, number];

  return (
    <section className="on-slate sec" aria-labelledby="timeline-title">
      <div className="wrap">
        <h2 id="timeline-title" className="section-title mb-[clamp(20px,4vw,56px)]">{copy.about.timelineTitle}</h2>
        <ol
          ref={ref}
          className="ht desktop:grid-cols-[repeat(var(--count),minmax(0,1fr))]"
          style={{ '--count': items.length } as CSSProperties}
        >
          <m.li
            data-line
            aria-hidden="true"
            style={{ originX: 0, originY: 0 }}
            initial={false}
            animate={play ? (vertical ? { scaleY: [0, 1] } : { scaleX: [0, 1] }) : undefined}
            transition={{ duration: TIMELINE.line, ease }}
          />
          {items.map((item, index) => (
            <li key={`${item.year}-${index}`} className={item.open ? 'open' : undefined}>
              <p className="y serif">{item.year}</p>
              <m.span
                data-mark
                aria-hidden="true"
                initial={false}
                animate={play ? { scale: [0.2, 1] } : undefined}
                transition={{ duration: TIMELINE.marker, ease, delay: FIRST_MARKER_DELAY + index * TIMELINE.markerStagger }}
              />
              <div className="b">
                <h3 className="font-bold">{item.title}</h3>
                {item.text ? <p className="text-muted">{item.text}</p> : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
