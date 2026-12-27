'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Monogram } from '@/components/Ui/Ui';
import { copy } from '@/content/copy';

const FULL_TEXT = '/legal';

export function DisclaimerDialog() {
  const pathname = usePathname();
  // Held in memory only: the choice is never stored.
  const [accepted, setAccepted] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const required = useRef(false);
  const isRequired = !accepted && pathname !== FULL_TEXT;

  useEffect(() => {
    required.current = isRequired;
    const node = dialog.current;
    if (!node) return;
    if (isRequired && !node.open) {
      returnTo.current = document.activeElement as HTMLElement | null;
      node.showModal();
    }
    if (!isRequired && node.open) {
      node.close();
      returnTo.current?.focus();
    }
  }, [isRequired]);

  // Only the button accepts. A browser may force a close on a repeated Escape.
  const reopen = () => {
    const node = dialog.current;
    if (required.current && node && !node.open) node.showModal();
  };
  const accept = () => {
    required.current = false;
    setAccepted(true);
  };

  return (
    <dialog ref={dialog} aria-labelledby="disclaimer-title" aria-describedby="disclaimer-intro" onCancel={(event) => event.preventDefault()} onClose={reopen} className="m-auto max-h-[calc(100dvh-40px)] w-[min(600px,calc(100%-40px))] overflow-y-auto border-t-[3px] border-gold bg-white p-6 text-navy backdrop:bg-navy/80 tablet:p-9">
      <div className="flex items-center gap-3">
        <Monogram size={44} />
        <p className="flex flex-col">
          <span className="serif text-[24px] leading-[1.1]">{copy.brand.name}</span>
          <span className="text-[13px] font-bold leading-[1.3]">{copy.brand.est}</span>
        </p>
      </div>
      <h2 id="disclaimer-title" className="mt-4 text-[32px] leading-[1.15] tablet:text-[36px]">{copy.disclaimer.title}</h2>
      <p id="disclaimer-intro" className="mt-4 text-[16px] leading-[1.65] text-graphite">{copy.disclaimer.intro}</p>
      <ul className="mt-4 text-[16px] leading-[1.55] text-graphite">
        {copy.disclaimer.points.map((point) => (
          <li key={point} className="border-t border-line py-2.5">{point}</li>
        ))}
      </ul>
      <div className="mt-3 flex flex-col items-start gap-3 tablet:flex-row tablet:items-center tablet:gap-5">
        <button type="button" className="btn solid" onClick={accept}>{copy.disclaimer.accept}</button>
        <Link href={FULL_TEXT} className="lk">
          <span>{copy.disclaimer.full}</span>
        </Link>
      </div>
    </dialog>
  );
}
