import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ButtonLink, ReviewTag, TextLink } from '@/components/Ui/Ui';
import { WindowArt } from '@/components/WindowArt/WindowArt';
import { resolveFlags } from '@/config/flags';
import { advocates } from '@/content/advocates';
import { copy } from '@/content/copy';
import { practiceAreas } from '@/content/practice-areas';
import { practiceDetails } from '@/content/practice-details';
import type { PracticeArea } from '@/content/types';
import { isReview } from '@/lib/mode';
import { isPlaceholder, isVisible, visible } from '@/lib/visible';

type Props = { params: Promise<{ slug: string }> };

const MATTER_SLOTS = 3;

export const dynamicParams = false;

export function generateStaticParams() {
  return visible(practiceAreas).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = visible(practiceAreas).find((entry) => entry.slug === slug);
  return area
    ? { title: area.name, description: `${area.name}: Madekar & Company, Mumbai.`, alternates: { canonical: `/practice-areas/${area.slug}` } }
    : {};
}

/** Approved wording, or the placeholders in a review build. Empty means leave it out. */
function approvedText(area: PracticeArea) {
  if (!resolveFlags().practiceDescriptions) return { description: undefined, matters: [], isDraft: false };
  const review = isReview();
  const allowed = (value: string) => review || !isPlaceholder(value);
  const draft = isVisible(practiceDetails[area.slug]) ? practiceDetails[area.slug] : undefined;
  const description = area.description ?? draft?.description ?? copy.practice.descriptionPlaceholder;
  const matters = area.matters ?? draft?.matters ?? Array<string>(MATTER_SLOTS).fill(copy.practice.matterPlaceholder);
  const isDraft = !area.description && draft !== undefined && draft.status !== 'approved';
  return { description: allowed(description) ? description : undefined, matters: matters.filter(allowed), isDraft };
}

function Matters({ matters }: { matters: readonly string[] }) {
  return (
    <section className="sec on-slate">
      <div className="wrap s2 top">
        <h2 className="section-title">{copy.practice.mattersTitle}</h2>
        <ul className="border-b border-line">
          {matters.map((matter, index) => (
            <li key={`${index}-${matter}`} className="border-t border-line py-4 font-semibold">
              {matter}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function AreaAdvocates({ slug }: { slug: PracticeArea['slug'] }) {
  const review = isReview();
  // Review shows every advocate, so each can confirm or decline the area.
  const listed = visible(advocates).filter((advocate) => review || advocate.areas.includes(slug));
  if (listed.length === 0) return null;
  return (
    <section className="sec">
      <div className="wrap s2 top">
        <h2 className="section-title">{copy.practice.advocatesTitle}</h2>
        <div className="flex flex-col gap-4">
          {review ? <p className="text-muted">{copy.practice.advocatesNote}</p> : null}
          <div className="flex flex-wrap gap-3">
            {listed.map((advocate) => (
              <ButtonLink key={advocate.slug} href={`/advocates/${advocate.slug}`}>
                {advocate.name}
              </ButtonLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Neighbours({ previous, next }: { previous: PracticeArea; next: PracticeArea }) {
  return (
    <nav aria-label={copy.practice.title} className="wrap pb-12">
      <div className="flex flex-col items-start gap-2 border-t border-gold pt-7 tablet:flex-row tablet:justify-between">
        <TextLink href={`/practice-areas/${previous.slug}`} arrow={false}>
          {previous.name}
        </TextLink>
        <TextLink href={`/practice-areas/${next.slug}`}>{next.name}</TextLink>
      </div>
    </nav>
  );
}

export default async function PracticeAreaPage({ params }: Props) {
  const { slug } = await params;
  const areas = visible(practiceAreas);
  const index = areas.findIndex((entry) => entry.slug === slug);
  const area = areas[index];
  if (!area) notFound();
  const previous = areas[(index - 1 + areas.length) % areas.length];
  const next = areas[(index + 1) % areas.length];
  const { description, matters, isDraft } = approvedText(area);

  return (
    <>
      <div className="wrap pt-12 pb-[var(--section-padding)] max-tablet:pt-8">
        <TextLink href="/practice-areas" arrow={false}>
          {copy.practice.all}
        </TextLink>
        <div className="s2 mt-6">
          <div className="flex flex-col items-start gap-6">
            <h1 className="page-title">{area.name}</h1>
            {area.status === 'approved' ? null : <ReviewTag />}
            {isDraft ? <ReviewTag>Draft wording, to confirm</ReviewTag> : null}
            {description ? <p className="intro-lead">{description}</p> : null}
          </div>
          <WindowArt id={area.window} strokeWidth={1.4} className="mx-auto h-auto w-[clamp(216px,23vw,340px)] [&>path:first-child]:fill-slate" />
        </div>
      </div>
      {matters.length > 0 ? <Matters matters={matters} /> : null}
      <AreaAdvocates slug={area.slug} />
      {areas.length > 1 && previous && next ? <Neighbours previous={previous} next={next} /> : null}
    </>
  );
}
