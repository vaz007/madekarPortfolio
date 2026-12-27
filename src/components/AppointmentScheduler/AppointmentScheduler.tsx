'use client';

import { useEffect, useRef, useState } from 'react';
import { Monogram } from '@/components/Ui/Ui';
import { copy } from '@/content/copy';
import { isCalendlyUrl, mountCalendly } from './calendly';
import { InviteForm } from './InviteForm';
import { Message, Skeleton } from './states';

export type SchedulerView = 'ready' | 'loading' | 'unavailable' | 'error' | 'invite' | 'off';

export type SchedulerProps = {
  access: 'public' | 'invite';
  /** Public Calendly link. Ignored for invitation access. */
  url?: string;
  telephone: string | null;
  /** Meeting length and place, once visible. */
  details: readonly string[];
  /** Set when the firm pauses bookings. */
  paused?: boolean;
};

function firstView({ access, url, paused }: SchedulerProps): SchedulerView {
  if (paused) return 'unavailable';
  if (access === 'invite') return 'invite';
  return isCalendlyUrl(url) ? 'loading' : 'off';
}

export function AppointmentScheduler(props: SchedulerProps) {
  const [view, setView] = useState<SchedulerView>(() => firstView(props));
  const [url, setUrl] = useState(props.access === 'public' ? props.url : undefined);
  const [attempt, setAttempt] = useState(0);
  const parent = useRef<HTMLDivElement>(null);
  const hasWidget = view === 'loading' || view === 'ready';

  useEffect(() => {
    if (!hasWidget || !url || !parent.current) return;
    return mountCalendly(url, parent.current, {
      onReady: () => setView('ready'),
      onError: () => setView('error'),
    });
    // `view` is deliberately not a dependency: loading to ready keeps the widget.
  }, [hasWidget, url, attempt]);

  const retry = () => {
    setAttempt((count) => count + 1);
    setView('loading');
  };
  const accept = (link: string) => {
    setUrl(link);
    setView('loading');
  };

  return (
    <div className="cq">
      <div className="sc" data-view={view}>
        <div className="on-navy flex flex-col justify-between gap-6 p-[clamp(22px,3.7cqw,40px)]">
          <div className="flex flex-col items-start gap-4">
            <Monogram reversed />
            <h2 className="text-[30px] leading-[1.15]">{copy.appointments.panelTitle}</h2>
            {props.details.length > 0 ? (
              <p className="text-[15px]">
                {props.details.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            ) : null}
          </div>
          <p className="text-[14px] opacity-85">{copy.appointments.panelNote}</p>
        </div>
        <div className={`relative flex min-w-0 flex-col ${view === 'ready' ? '' : 'p-[clamp(20px,3.7cqw,40px)]'} ${hasWidget ? '' : 'justify-center'}`}>
          {view === 'loading' ? <Skeleton /> : null}
          {hasWidget ? (
            <div
              ref={parent}
              data-testid="calendly-parent"
              inert={view === 'loading'}
              className={view === 'loading' ? 'pointer-events-none absolute inset-0 opacity-0' : 'h-[700px] w-full'}
            />
          ) : null}
          {view === 'invite' ? <InviteForm onAccepted={accept} /> : null}
          {view === 'unavailable' || view === 'error' || view === 'off' ? (
            <Message state={view} telephone={props.telephone} onRetry={retry} />
          ) : null}
        </div>
      </div>
    </div>
  );
}
