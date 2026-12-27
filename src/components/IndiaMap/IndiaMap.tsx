'use client';

import { animate, inView } from 'motion/react';
import { useEffect, useId, useRef } from 'react';
import { copy } from '@/content/copy';
import { EASE_STANDARD, RINGS } from '@/lib/motion';
import { indiaOutline } from './outline';

// From illustrations/india-map.svg. The map marks Mumbai only.
const MUMBAI = { x: 111.7, y: 429.1 } as const;
const RING_SET = [
  { radius: 150, opacity: 0.9 },
  { radius: 300, opacity: 0.6 },
  { radius: 450, opacity: 0.4 },
] as const;
const LABEL = 'Outline map of India with Mumbai marked as the firm’s base.';

/** Grows each ring from Mumbai once, then leaves it at its server-rendered radius. */
function expandRings(rings: Element[]) {
  return rings.map((ring, index) => {
    const radius = Number(ring.getAttribute('data-ring'));
    return animate(0, 1, {
      duration: RINGS.duration,
      delay: RINGS.stagger * index,
      ease: EASE_STANDARD,
      onUpdate: (v) => ring.setAttribute('r', (radius * v).toFixed(1)),
      onComplete: () => ring.setAttribute('r', String(radius)),
    });
  });
}

export function IndiaMap() {
  const ref = useRef<SVGSVGElement>(null);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const dots = `dots-${id}`;
  const clip = `india-${id}`;

  useEffect(() => {
    const svg = ref.current;
    if (!svg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let controls: ReturnType<typeof expandRings> = [];
    // No leave handler is returned, so motion stops observing after the first entry.
    const stop = inView(
      svg,
      () => {
        controls = expandRings([...svg.querySelectorAll('[data-ring]')]);
      },
      { amount: RINGS.amount },
    );
    return () => {
      stop();
      controls.forEach((control) => control.stop());
    };
  }, []);

  return (
    <div className="cq">
      <svg ref={ref} viewBox="0 0 640 720" role="img" aria-label={LABEL} className="block h-auto max-h-[720px] w-full overflow-visible">
        <defs>
          <pattern id={dots} width="13" height="22" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.35" fill="#F9F8F5" fillOpacity=".42" />
            <circle cx="9.5" cy="14" r="1.35" fill="#F9F8F5" fillOpacity=".42" />
          </pattern>
          <clipPath id={clip}>
            <path d={indiaOutline} />
          </clipPath>
        </defs>
        <path d={indiaOutline} fill="#1B3450" />
        <g clipPath={`url(#${clip})`}>
          <rect width="640" height="720" fill={`url(#${dots})`} />
          <g fill="none" stroke="#B79D72" strokeWidth="1.6">
            {RING_SET.map(({ radius, opacity }) => (
              <circle key={radius} data-ring={radius} cx={MUMBAI.x} cy={MUMBAI.y} r={radius} strokeOpacity={opacity} />
            ))}
          </g>
        </g>
        <path d={indiaOutline} fill="none" stroke="#E8ECF0" strokeWidth="1.3" strokeLinejoin="round" />
        <circle cx={MUMBAI.x} cy={MUMBAI.y} r="8" fill="#C9AE80" />
        <circle cx={MUMBAI.x} cy={MUMBAI.y} r="3" fill="#10233A" />
        <text x="95.7" y="436.1" textAnchor="end" fill="#F9F8F5" className="mapt font-semibold">
          {copy.home.mumbai}
        </text>
      </svg>
    </div>
  );
}
