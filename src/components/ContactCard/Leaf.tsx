import type { RefObject } from 'react';
import { Monogram } from '@/components/Ui/Ui';

type Props = { side: 'left' | 'right'; leafRef: RefObject<HTMLDivElement | null>; open: boolean; name: string };

/** One shutter of the card: navy outside, arched window inside. Decorative. */
export function Leaf({ side, leafRef, open, name }: Props) {
  return (
    <div ref={leafRef} aria-hidden="true" data-open={open} className={`leaf leaf-${side}`}>
      <div className="leaf-front">
        <Monogram reversed size={56} />
        <p className="serif text-[22px]">{name}</p>
      </div>
      <div className="leaf-back">
        <svg viewBox="0 0 220 600" preserveAspectRatio="none" fill="none" strokeWidth="1.4" className="absolute inset-0 h-full w-full">
          <path d="M36 560V190A148 148 0 0 1 110 61.8A148 148 0 0 1 184 190V560Z" stroke="#7D93AB" />
          <path d="M58 538V204A104 104 0 0 1 110 114A104 104 0 0 1 162 204V538Z" stroke="#A58B61" />
        </svg>
      </div>
    </div>
  );
}
