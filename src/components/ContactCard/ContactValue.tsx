import { isPlaceholder } from '@/lib/visible';

const LINK = 'inline-flex min-h-11 items-center underline decoration-gold underline-offset-4 hover:decoration-2';

/** tel: and mailto: only once the value is real; a placeholder stays plain text. */
export function ContactValue({ kind, value }: { kind: 'tel' | 'mailto'; value: string }) {
  if (isPlaceholder(value)) return <span>{value}</span>;
  const target = kind === 'tel' ? value.replace(/[^+\d]/g, '') : value;
  return (
    <a className={LINK} href={`${kind}:${target}`}>
      {value}
    </a>
  );
}
