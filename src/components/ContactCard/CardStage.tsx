'use client';

import { useEffect, useRef, useState } from 'react';
import { Monogram } from '@/components/Ui/Ui';
import { loadMK } from '@/lib/mk';
import { Leaf } from './Leaf';
import { toVCard } from './vcard';

export type Person = { tab: string; name: string; roles: string[]; rows: { label: string; value: string }[] };

export function CardStage({ people, organisation }: { people: Person[]; organisation: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const left = useRef<HTMLDivElement>(null);
  const right = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(true);
  const [tab, setTab] = useState(0);
  const [note, setNote] = useState('');
  const person = people[tab] ?? people[0]!;

  // Open in the server HTML. With motion it shuts on first sight, then swings open once.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const offs: (() => void)[] = [];
    let dead = false;
    void loadMK().then((mk) => {
      const [s, c, l, r] = [stage.current, card.current, left.current, right.current];
      if (dead || !mk || !s || !c || !l || !r) return;
      offs.push(mk.tilt(s, c));
      let played = false;
      offs.push(mk.seen(s, () => {
        if (played || !mk.shut(l, r)) return;
        played = true;
        setOpen(false);
        timer = setTimeout(() => swing(true), 750);
      }, 0.35));
    });
    return () => {
      dead = true;
      clearTimeout(timer);
      offs.forEach((off) => off());
    };
  }, []);

  function swing(next: boolean) {
    setOpen(next);
    if (left.current && right.current) window.MK?.leaves(left.current, right.current, next);
  }

  async function copyValue(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setNote(`${label} copied`);
    } catch {
      setNote('Copying is blocked in this browser');
    }
  }

  function save() {
    const url = URL.createObjectURL(new Blob([toVCard(person, organisation)], { type: 'text/vcard' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `${person.name.replace(/[^a-z]+/gi, '-')}.vcf`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  return (
    <div ref={stage} className="stage">
      <div ref={card} className="p3">
        <div className="card-face" role="region" aria-label="Contact details" inert={!open}>
          <div className="flex items-center gap-3">
            <Monogram size={40} />
            <div className="flex flex-1 border-b border-line" role="group" aria-label="Whose details to show">
              {people.map((entry, index) => (
                <button key={entry.tab} type="button" className="seg" aria-pressed={index === tab} onClick={() => { setTab(index); setNote(''); }}>
                  {entry.tab}
                </button>
              ))}
            </div>
          </div>
          <div key={person.name} className="card-panel">
            <p className="serif text-[clamp(26px,3vw,34px)] leading-[1.15]">{person.name}</p>
            {person.roles.map((role) => (
              <p key={role} className="text-[15px] text-muted">{role}</p>
            ))}
            <ul className="mt-4">
              {person.rows.map((row) => (
                <li key={row.label} className="flex items-center justify-between gap-3 border-t border-line py-2">
                  <div className="min-w-0">
                    <p className="text-[13.5px] text-muted">{row.label}</p>
                    <p className="font-semibold [overflow-wrap:anywhere]">{row.value}</p>
                  </div>
                  <button type="button" className="cp" aria-label={`Copy ${row.label.toLowerCase()}`} onClick={() => void copyValue(row.label, row.value)}>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M6 6H15V15H6ZM12 6V3H3V12H6" /></svg>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <p aria-live="polite" className="min-h-[22px] text-[14px] text-muted">{note}</p>
          <div className="grid grid-cols-2 gap-2.5">
            <button type="button" className="btn solid" onClick={save}>Save contact</button>
            <button type="button" className="btn" onClick={() => swing(false)}>Close card</button>
          </div>
        </div>
        <Leaf side="left" leafRef={left} open={open} name={organisation} />
        <Leaf side="right" leafRef={right} open={open} name={organisation} />
        {open ? null : (
          <button type="button" className="card-open" onClick={() => swing(true)}>Open card</button>
        )}
      </div>
    </div>
  );
}
