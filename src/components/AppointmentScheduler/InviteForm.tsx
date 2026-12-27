'use client';

import { useRef, useState, type FormEvent } from 'react';
import { copy } from '@/content/copy';
import { isCalendlyUrl } from './calendly';

export const INVITE_ENDPOINT = '/api/appointments/invite';
export const MAX_CODE_LENGTH = 128;

/** Resolves to the private link, or null for any refusal or failure. */
async function checkCode(code: string): Promise<string | null> {
  try {
    const response = await fetch(INVITE_ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ code }),
    });
    if (!response.ok) return null;
    const body: { url?: unknown } = await response.json();
    return isCalendlyUrl(body.url) ? body.url : null;
  } catch (error) {
    console.error('Invitation code check failed', error);
    return null;
  }
}

export function InviteForm({ onAccepted }: { onAccepted: (url: string) => void }) {
  const text = copy.appointments.invite;
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  // Counts refusals so the message is announced again each time.
  const [refusals, setRefusals] = useState(0);
  const invalid = refusals > 0;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const code = input.current?.value.trim() ?? '';
    setBusy(true);
    const url = code ? await checkCode(code) : null;
    setBusy(false);
    if (url) return onAccepted(url);
    setRefusals((count) => count + 1);
    input.current?.focus();
  };

  return (
    <form onSubmit={submit} noValidate className="flex w-full max-w-[510px] flex-col items-start gap-4">
      <h2 className="text-[clamp(30px,3.7cqw,40px)] leading-[1.15]">{text.title}</h2>
      <p className="text-graphite">{text.text}</p>
      <label htmlFor="invite-code" className="text-[15px] font-bold">
        {text.label}
      </label>
      <input
        ref={input}
        id="invite-code"
        name="code"
        className="fld"
        autoComplete="off"
        spellCheck={false}
        maxLength={MAX_CODE_LENGTH}
        aria-invalid={invalid}
        aria-describedby="invite-none"
      />
      <button type="submit" className="btn solid" disabled={busy}>
        {text.submit}
      </button>
      <p key={refusals} id="invite-none" role={invalid ? 'alert' : undefined} className={`text-[15px] ${invalid ? 'text-error' : 'text-muted'}`}>
        {text.none}
      </p>
    </form>
  );
}
