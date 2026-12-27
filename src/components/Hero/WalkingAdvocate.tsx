'use client';

import { useEffect, useRef } from 'react';
import { figure } from './figure';
import { DURATION, frameAt } from './walk';

/** Closing line of the sequence. */
const VERDICT = 'Justice served.';

const SKIN = '#A9765A';
const PATHS = ['farSleeve', 'farHand', 'farShoe', 'nearShoe', 'saree', 'pleats', 'border', 'gown', 'folds', 'rim', 'chest', 'bands', 'nearSleeve', 'nearHand'] as const;
type PathName = (typeof PATHS)[number];

const STYLE: Record<PathName, React.SVGProps<SVGPathElement>> = {
  farSleeve: { fill: '#0B111D' },
  farHand: { fill: '#8A5E47' },
  farShoe: { fill: '#05080F' },
  nearShoe: { fill: '#080C15' },
  saree: { fill: 'url(#wk-saree)' },
  pleats: { fill: 'none', stroke: '#B7AE9B', strokeWidth: 1.1, opacity: 0.8 },
  border: { fill: 'none', stroke: '#A58B61', strokeWidth: 4 },
  gown: { fill: 'url(#wk-gown)' },
  folds: { fill: 'none', stroke: '#05080F', strokeWidth: 2.2, strokeLinecap: 'round', opacity: 0.85 },
  rim: { fill: 'none', stroke: '#D8C191', strokeWidth: 1.1, opacity: 0.55 },
  chest: { fill: '#05080F' },
  bands: { fill: '#F4F2EC' },
  nearSleeve: { fill: 'url(#wk-sleeve)', stroke: '#2C3A52', strokeWidth: 0.8 },
  nearHand: { fill: SKIN },
};

/** A senior woman advocate in gown and bands, posed frame by frame. Decorative. */
export function WalkingAdvocate() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = root.current;
    const svg = box?.querySelector('svg');
    const verdict = box?.querySelector<HTMLElement>('.wk-verdict');
    const glow = box?.querySelector<HTMLElement>('.wk-glow');
    if (!box || !svg || !verdict || !glow) return;
    const camera = box.parentElement?.querySelector<HTMLElement>('.hcanvas') ?? null;
    const part = (name: string) => svg.querySelector(`[data-part="${name}"]`)!;
    const narrow = window.matchMedia('(max-width: 699px)').matches;

    const draw = (t: number) => {
      const frame = frameAt(t, narrow);
      const pose = figure(frame);
      const paths: Record<PathName, string> = {
        ...pose, farSleeve: pose.far.sleeve, farHand: pose.far.hand, nearSleeve: pose.near.sleeve, nearHand: pose.near.hand,
      };
      PATHS.forEach((name) => part(name).setAttribute('d', paths[name]));
      const { x, y, side, front } = pose.head;
      part('head').setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      part('bun').setAttribute('cx', (-20 * side).toFixed(1));
      part('face').setAttribute('transform', `translate(${(9 * side).toFixed(1)} 0) scale(${(1 - side * 0.3).toFixed(2)} 1)`);
      part('hairline').setAttribute('transform', `translate(${(-5 * side).toFixed(1)} 0)`);
      part('nose').setAttribute('opacity', side.toFixed(2));
      part('lensB').setAttribute('opacity', Math.min(1, front * 2).toFixed(2));
      part('shadow').setAttribute('rx', pose.shadowWidth.toFixed(1));
      svg.style.transform = `translate(${(frame.x * box.clientWidth - svg.clientWidth / 2).toFixed(1)}px, ${(frame.y * box.clientHeight - svg.clientHeight * 0.972).toFixed(1)}px) scale(${frame.scale.toFixed(3)})`;
      svg.style.opacity = String(frame.opacity);
      if (camera) camera.style.transform = `scale(${frame.camera.toFixed(4)})`;
      verdict.style.opacity = String(frame.verdict);
      verdict.style.transform = `translateY(${((1 - frame.verdict) * 12).toFixed(1)}px)`;
      glow.style.opacity = String(frame.verdict * 0.8);
    };

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let id = 0;
    let start: number | undefined;
    const tick = (now: number) => {
      start ??= now;
      const t = Math.min(DURATION, (now - start) / 1000);
      draw(t);
      if (t < DURATION) id = requestAnimationFrame(tick);
    };
    const settle = () => draw(DURATION);
    if (still) {
      settle();
      if (camera) camera.style.transform = 'none';
    } else id = requestAnimationFrame(tick);
    const resize = () => { if (still || (start !== undefined && performance.now() - start > DURATION * 1000)) settle(); };
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div ref={root} className="walk" aria-hidden="true">
      <p className="wk-verdict">{VERDICT}</p>
      <div className="wk-glow" />
      <svg viewBox="0 0 200 500" focusable="false">
        <defs>
          <linearGradient id="wk-gown" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#0C1220" /><stop offset=".55" stopColor="#151F31" /><stop offset="1" stopColor="#25324A" />
          </linearGradient>
          <linearGradient id="wk-sleeve" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#0E1524" /><stop offset="1" stopColor="#202D43" />
          </linearGradient>
          <linearGradient id="wk-saree" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#C9C1B0" /><stop offset=".6" stopColor="#EDE8DC" /><stop offset="1" stopColor="#FBF7EC" />
          </linearGradient>
        </defs>
        <ellipse data-part="shadow" cx="100" cy="486" rx="52" ry="7" fill="#040914" opacity=".5" />
        {PATHS.slice(0, 12).map((name) => <path key={name} data-part={name} {...STYLE[name]} />)}
        <g data-part="head">
          <circle data-part="bun" cx="0" cy="12" r="17" fill="#100C0C" />
          <path d="M-9 22h18v22q-9 7 -18 0z" fill="#8A5E47" />
          <ellipse cx="0" cy="0" rx="23" ry="29" fill={SKIN} />
          <path data-part="nose" d="M21 -3q10 9 0 12z" fill={SKIN} />
          <path data-part="hairline" d="M-25 8C-30 -24 -14 -35 2 -34C20 -33 29 -20 26 3C20 -6 16 -14 10 -20C2 -10 -10 -6 -19 -5C-20 2 -21 10 -18 20C-22 18 -24 14 -25 8z" fill="#171112" />
          <path d="M-14 -28Q0 -36 17 -27" fill="none" stroke="#8D8884" strokeWidth="1.4" strokeLinecap="round" />
          <g data-part="face" fill="none" stroke="#2A1C18" strokeWidth="1.3" strokeLinecap="round">
            <rect x="-15" y="-6" width="12" height="8" rx="3" />
            <g data-part="lensB"><rect x="4" y="-6" width="12" height="8" rx="3" /><path d="M-3 -3q3.500 -2 7 0" /></g>
            <path d="M-5 16q6 2.500 11 0" strokeWidth="1.8" stroke="#6E3D34" />
          </g>
        </g>
        {PATHS.slice(12).map((name) => <path key={name} data-part={name} {...STYLE[name]} />)}
      </svg>
    </div>
  );
}
