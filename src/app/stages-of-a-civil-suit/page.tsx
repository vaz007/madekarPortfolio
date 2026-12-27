import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { StagesList } from '@/components/StagesList/StagesList';
import { PageIntro } from '@/components/Ui/Ui';
import { resolveFlags } from '@/config/flags';
import { copy } from '@/content/copy';

// Held page: not indexed, not in the sitemap.
export const metadata: Metadata = { title: copy.stages.title, robots: { index: false, follow: false } };

export default function StagesPage() {
  if (!resolveFlags().litigationProcess) notFound();

  return (
    <div className="wrap sec">
      <PageIntro title={copy.stages.title} lead={copy.stages.lead} />
      <div className="mt-[clamp(32px,4.6vw,72px)]">
        <StagesList />
      </div>
    </div>
  );
}
