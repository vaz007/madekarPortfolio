'use client';

import { useEffect, useRef } from 'react';
import { loadMK } from '@/lib/mk';

export function HeroScene() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let dead = false;
    let destroy: (() => void) | undefined;
    let still: ReturnType<typeof setTimeout>;
    void loadMK().then((mk) => {
      const node = canvas.current;
      if (dead || !mk || !node?.parentElement) return;
      const scene = mk.arcade(node, { host: node.parentElement });
      destroy = () => scene.destroy();
      // Redrawing the corridor every frame stalls phones, so they keep one still scene.
      if (window.matchMedia('(max-width: 699px)').matches) still = setTimeout(() => scene.pause(true), 300);
    });
    return () => {
      dead = true;
      clearTimeout(still);
      destroy?.();
    };
  }, []);

  return (
    <>
      <canvas ref={canvas} aria-hidden="true" className="hcanvas" />
      <div aria-hidden="true" className="hshade" />
    </>
  );
}
