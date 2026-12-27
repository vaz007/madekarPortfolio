'use client';

import { useEffect, useRef } from 'react';
import { loadMK } from '@/lib/mk';

export function HeroScene() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let dead = false;
    let destroy: (() => void) | undefined;
    void loadMK().then((mk) => {
      const node = canvas.current;
      if (dead || !mk || !node?.parentElement) return;
      // One still drawing: the only movement is the view walking forward with the advocate (CSS).
      const scene = mk.arcade(node, { host: node.parentElement, still: true });
      scene.pause(true);
      destroy = () => scene.destroy();
    });
    return () => {
      dead = true;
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
