'use client';

import { m, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { Frame } from '@/components/Ui/Ui';
import type { Photo } from '@/content/types';
import { PORTRAIT_SPRING, portraitLayoutId } from '@/lib/motion';

type Props = { slug: string; name: string; photo?: Photo; sizes: string; priority?: boolean };

/** One 4:5 portrait. The shared layoutId keeps its identity between list, summary and profile. */
export function Portrait({ slug, name, photo, sizes, priority = false }: Props) {
  const reduced = useReducedMotion();
  return (
    <m.div
      layoutId={portraitLayoutId(slug)}
      transition={reduced ? { duration: 0 } : PORTRAIT_SPRING}
      className="relative aspect-[4/5] w-full"
    >
      {photo ? (
        <Image src={photo.src} alt={name} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <Frame label={`Portrait: ${name}`} className="h-full w-full" />
      )}
    </m.div>
  );
}
