'use client';

import { useEffect, useRef, useState } from 'react';
import { loadMK, type MK } from '@/lib/mk';
import { IndiaMap } from './IndiaMap';

type View = 'india' | 'world';
type Globe = ReturnType<MK['globe']>;

const LABEL = 'Outline map of India with Mumbai marked as the firm’s base. In the globe view, use the arrow keys to turn it.';
const NUDGE: Record<string, [number, number]> = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, 6], ArrowDown: [0, -6] };

/** The static SVG map stays until the globe has loaded, and if it never does. */
export function IndiaGlobe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const globe = useRef<Globe | null>(null);
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<View>('india');

  useEffect(() => {
    let dead = false;
    void loadMK().then((mk) => {
      if (dead || !mk || !canvas.current) return;
      globe.current = mk.globe(canvas.current, {});
      setReady(true);
    });
    return () => {
      dead = true;
      globe.current?.destroy();
    };
  }, []);

  const go = (next: View) => {
    setView(next);
    globe.current?.to(next);
  };

  return (
    <div className="globe-box">
      {ready ? null : (
        <div className="globe-still">
          <IndiaMap />
        </div>
      )}
      <canvas
        ref={canvas}
        role="img"
        aria-label={LABEL}
        aria-hidden={ready ? undefined : true}
        tabIndex={ready ? 0 : -1}
        className={ready ? 'globe' : 'globe invisible'}
        onKeyDown={(event) => {
          const move = NUDGE[event.key];
          if (!move || view !== 'world') return;
          event.preventDefault();
          globe.current?.nudge(...move);
        }}
      />
      {ready ? (
        <div className="flex flex-wrap justify-center gap-2">
          <button type="button" className="seg" aria-pressed={view === 'india'} onClick={() => go('india')}>India</button>
          <button type="button" className="seg" aria-pressed={view === 'world'} onClick={() => go('world')}>Globe</button>
        </div>
      ) : null}
    </div>
  );
}
