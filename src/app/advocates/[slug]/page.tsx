import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { listAdvocates } from '@/components/AdvocateDirectory/data';
import { AdvocateProfile } from '@/components/AdvocateProfile/AdvocateProfile';
import { resolveFlags } from '@/config/flags';
import { isReview } from '@/lib/mode';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

const listed = () => listAdvocates(isReview(), resolveFlags().additionalProfiles);

export function generateStaticParams() {
  return listed().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const advocate = listed().find((a) => a.slug === slug);
  return advocate ? { title: advocate.name } : {};
}

export default async function ProfilePage({ params }: Props) {
  const { slug } = await params;
  const all = listed();
  const advocate = all.find((a) => a.slug === slug);
  if (!advocate) notFound();
  return <AdvocateProfile advocate={advocate} others={all.filter((a) => a.slug !== slug)} review={isReview()} />;
}
