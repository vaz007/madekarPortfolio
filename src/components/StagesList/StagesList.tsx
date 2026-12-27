import { copy } from '@/content/copy';

export function StagesList() {
  return (
    <>
      <ol className="tl">
        {copy.stages.steps.map(([title, body]) => (
          <li key={title}>
            <span className="dot" aria-hidden="true" />
            <h2 className="text-[24px] leading-[1.2]">{title}</h2>
            <p className="mt-3 text-[16px] text-graphite">{body}</p>
          </li>
        ))}
      </ol>
      <p className="mt-9 max-w-[620px] text-[15px] text-muted">{copy.stages.note}</p>
    </>
  );
}
