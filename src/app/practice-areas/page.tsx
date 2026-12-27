import type { Metadata } from 'next';
import { PracticeWindow } from '@/components/PracticeWindow/PracticeWindow';
import { PageIntro } from '@/components/Ui/Ui';
import { copy } from '@/content/copy';
import { practiceAreas } from '@/content/practice-areas';
import { visible } from '@/lib/visible';

export const metadata: Metadata = { title: copy.practice.title, description: 'Areas of civil litigation and dispute resolution at Madekar & Company, Mumbai.', alternates: { canonical: '/practice-areas' } };

export default function PracticeDirectoryPage() {
  const areas = visible(practiceAreas);
  return (
    <div className="sec">
      <div className="wrap">
        <PageIntro title={copy.practice.title} lead={copy.practice.lead} />
        {areas.length > 0 ? (
          <ul className="w5 all mt-[clamp(40px,7.8vw,112px)]">
            {areas.map((area) => (
              <li key={area.slug}>
                <PracticeWindow area={area} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
