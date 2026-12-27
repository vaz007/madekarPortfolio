import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { InsightsList } from '@/components/InsightsList/InsightsList';
import { PageIntro } from '@/components/Ui/Ui';
import { resolveFlags } from '@/config/flags';
import { copy } from '@/content/copy';

// Held page: not indexed, not in the sitemap.
export const metadata: Metadata = { title: copy.insights.title, robots: { index: false, follow: false } };

export const generateStaticParams = () => [{ slug: [] as string[] }];

export default async function InsightsPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params;
  // No article exists yet, so every article address is not found.
  if (!resolveFlags().legalInsights || slug?.length) notFound();

  return (
    <div className="wrap sec">
      <PageIntro title={copy.insights.title} lead={copy.insights.lead} />
      <InsightsList />
    </div>
  );
}
