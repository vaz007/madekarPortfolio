import Link from 'next/link';
import { ContactValue } from '@/components/ContactCard/ContactValue';
import { copy } from '@/content/copy';

const text = copy.appointments;

export function Skeleton() {
  return (
    <div>
      <p role="status" className="text-[18px] font-bold">
        {text.loading}
      </p>
      <div aria-hidden="true" className="mt-8 flex flex-col gap-3">
        <div className="sk h-[22px] w-2/5" />
        {[0, 1, 2, 3, 4].map((bar) => (
          <div key={bar} className="sk h-[56px] w-full" />
        ))}
      </div>
    </div>
  );
}

type MessageProps = {
  state: 'unavailable' | 'error' | 'off';
  telephone: string | null;
  onRetry: () => void;
};

export function Message({ state, telephone, onRetry }: MessageProps) {
  const { title, text: body } = text[state];
  return (
    <div role={state === 'error' ? 'alert' : undefined} className="flex max-w-[520px] flex-col items-start gap-4">
      <h2 className="text-[clamp(30px,3.7cqw,40px)] leading-[1.15]">{title}</h2>
      <p className="text-graphite">{body}</p>
      {telephone ? (
        <p className="text-[18px] font-bold">
          <ContactValue kind="tel" value={telephone} />
        </p>
      ) : null}
      <div className="flex flex-wrap gap-3">
        {state === 'error' ? (
          <button type="button" className="btn solid" onClick={onRetry}>
            {text.error.retry}
          </button>
        ) : null}
        <Link href="/contact" className="btn">
          {text.contactLink}
        </Link>
      </div>
    </div>
  );
}
