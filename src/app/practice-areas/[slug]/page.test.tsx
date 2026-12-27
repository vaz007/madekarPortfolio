import { render, screen } from '@testing-library/react';
import AreaPage, { dynamicParams, generateMetadata, generateStaticParams } from './page';

const data = vi.hoisted(() => ({ approve: false }));
vi.mock('@/content/practice-areas', async (original) => {
  const real = await original<typeof import('@/content/practice-areas')>();
  return { ...real, get practiceAreas() { return data.approve ? real.practiceAreas.slice(0, 1).map((a) => ({ ...a, status: 'approved' as const })) : real.practiceAreas; } };
});
const params = (slug: string) => ({ params: Promise.resolve({ slug }) });
afterEach(() => { vi.unstubAllEnvs(); data.approve = false; });

describe('Practice area page', () => {
  it('generates params from visible areas only', () => {
    expect(dynamicParams).toBe(false);
    expect(generateStaticParams()).toEqual([]);
    vi.stubEnv('SITE_MODE', 'review');
    expect(generateStaticParams()).toHaveLength(10);
  });

  it('titles the page after the area', async () => {
    vi.stubEnv('SITE_MODE', 'review');
    expect(await generateMetadata(params('writ-proceedings'))).toMatchObject({ title: 'Writ Proceedings', alternates: { canonical: '/practice-areas/writ-proceedings' } });
    expect(await generateMetadata(params('nope'))).toEqual({});
  });

  it('calls notFound for unknown or unapproved areas', async () => {
    await expect(AreaPage(params('civil-litigation'))).rejects.toThrow();
  });

  it('wraps previous and next, and lists both advocates in review', async () => {
    vi.stubEnv('SITE_MODE', 'review');
    render(await AreaPage(params('civil-litigation')));
    expect(screen.getByRole('link', { name: 'Execution Proceedings' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Commercial Litigation' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Devika Madekar' })).toHaveAttribute('href', '/advocates/devika-madekar');
    expect(screen.getByText(/Shown only for advocates/)).toBeInTheDocument();
    expect(screen.queryByText('Matters in this area')).toBeNull();
  });

  it('shows labelled draft description and matters when the flag is previewed', async () => {
    vi.stubEnv('SITE_MODE', 'review');
    vi.stubEnv('REVIEW_FLAGS', 'practiceDescriptions');
    render(await AreaPage(params('execution-proceedings')));
    expect(screen.getByText('Draft wording, to confirm')).toBeInTheDocument();
    expect(screen.queryByText('[APPROVED TYPE OF MATTER]')).toBeNull();
  });

  it('omits advocates, neighbours and placeholders in publication', async () => {
    data.approve = true;
    const { container } = render(await AreaPage(params('civil-litigation')));
    expect(screen.queryByText('Advocates')).toBeNull();
    expect(screen.queryByRole('navigation')).toBeNull();
    expect(container.textContent).not.toContain('[');
  });
});
