import type { Metadata } from 'next';
import { AdvocateDirectory } from '@/components/AdvocateDirectory/AdvocateDirectory';
import { listAdvocates, toDirectoryEntry } from '@/components/AdvocateDirectory/data';
import { PageIntro } from '@/components/Ui/Ui';
import { resolveFlags } from '@/config/flags';
import { copy } from '@/content/copy';
import { isReview } from '@/lib/mode';

export const metadata: Metadata = { title: copy.advocates.title, description: 'The advocates of Madekar & Company, Mumbai.', alternates: { canonical: '/advocates' } };

export default function AdvocatesPage() {
  const review = isReview();
  const entries = listAdvocates(review, resolveFlags().additionalProfiles).map((a) => toDirectoryEntry(a, review));
  return (
    <>
      <div className="wrap pt-[clamp(48px,5.4vw,80px)]">
        <PageIntro title={copy.advocates.title} lead={copy.advocates.lead} />
      </div>
      <div className="wrap sec">
        <AdvocateDirectory advocates={entries} />
      </div>
    </>
  );
}
