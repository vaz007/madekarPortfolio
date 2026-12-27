import { render, screen } from '@testing-library/react';
import ProfilePage, { dynamicParams, generateMetadata, generateStaticParams } from './page';

afterEach(() => vi.unstubAllEnvs());
const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

test('static params come from visible advocates only', () => {
  expect(dynamicParams).toBe(false);
  vi.stubEnv('SITE_MODE', 'review');
  expect(generateStaticParams()).toEqual([{ slug: 'mukund-madekar' }, { slug: 'devika-madekar' }]);
  vi.stubEnv('SITE_MODE', 'publish');
  expect(generateStaticParams()).toEqual([]);
});

test('renders a known advocate with a title', async () => {
  vi.stubEnv('SITE_MODE', 'review');
  render(await ProfilePage(params('devika-madekar')));
  expect(screen.getByRole('heading', { level: 1, name: 'Devika Madekar' })).toBeInTheDocument();
  expect(await generateMetadata(params('devika-madekar'))).toEqual({ title: 'Devika Madekar' });
});

test('unknown or unapproved slug is not found', async () => {
  vi.stubEnv('SITE_MODE', 'review');
  await expect(ProfilePage(params('nobody'))).rejects.toThrow();
  expect(await generateMetadata(params('nobody'))).toEqual({});
  vi.stubEnv('SITE_MODE', 'publish');
  await expect(ProfilePage(params('devika-madekar'))).rejects.toThrow();
});
