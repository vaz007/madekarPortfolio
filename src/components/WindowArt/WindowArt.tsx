import type { PracticeAreaSlug } from '@/content/types';
import { windowPaths } from './paths';

/** Practice window drawing. Decorative: the area name sits beside it. */
export function WindowArt({ id, className, strokeWidth = 1.8 }: { id: PracticeAreaSlug; className?: string; strokeWidth?: number }) {
  return (
    <svg className={className} viewBox="16 4 168 250" fill="none" strokeWidth={strokeWidth} aria-hidden="true" focusable="false">
      {windowPaths[id].map(({ d, gold }) => (
        <path key={d} d={d} stroke={gold ? '#A58B61' : '#10233A'} />
      ))}
    </svg>
  );
}
