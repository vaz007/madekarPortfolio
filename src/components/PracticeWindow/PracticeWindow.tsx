import { ReviewTag } from '@/components/Ui/Ui';
import { WindowArt } from '@/components/WindowArt/WindowArt';
import type { PracticeArea } from '@/content/types';
import { RedrawLink } from './RedrawLink';

/** Server component, so the review tag is decided on the server. */
export function PracticeWindow({ area }: { area: PracticeArea }) {
  return (
    <RedrawLink href={`/practice-areas/${area.slug}`}>
      <WindowArt id={area.window} />
      <span className="flex flex-col items-start gap-2">
        <span className="serif nm">{area.name}</span>
        {area.status === 'approved' ? null : <ReviewTag />}
      </span>
    </RedrawLink>
  );
}
