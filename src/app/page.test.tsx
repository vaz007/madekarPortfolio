import { render, screen } from '@testing-library/react';
import HomePage from './page';

vi.mock('@/components/AdvocateCard/AdvocateCard', () => ({ AdvocateCard: ({ advocate }: { advocate: { name: string } }) => <div>{advocate.name}</div> }));
vi.mock('@/components/IndiaMap/IndiaMap', () => ({ IndiaMap: () => <div data-testid="map" /> }));
vi.mock('@/components/ContactCard/ContactCard', () => ({ ContactCard: () => <div data-testid="card" /> }));
vi.mock('@/components/Dpdp/DpdpHome', () => ({ DpdpHome: () => null }));
afterEach(() => vi.unstubAllEnvs());

describe('Home', () => {
  it('shows advocates and five areas in review, without the map by default', () => {
    vi.stubEnv('SITE_MODE', 'review');
    render(<HomePage />);
    expect(screen.getByText('Devika Madekar')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(5);
    expect(screen.getByRole('link', { name: 'Complete directory' })).toHaveAttribute('href', '/practice-areas');
    expect(screen.queryByTestId('map')).toBeNull();
    expect(screen.getByTestId('card')).toBeInTheDocument();
  });

  it('shows the map when the nationwide flag is previewed', () => {
    vi.stubEnv('SITE_MODE', 'review');
    vi.stubEnv('REVIEW_FLAGS', 'nationwideContent');
    render(<HomePage />);
    expect(screen.getByTestId('map')).toBeInTheDocument();
  });

  it('omits empty sections and placeholders in publication', () => {
    const { container } = render(<HomePage />);
    expect(screen.queryByText('Our advocates')).toBeNull();
    expect(screen.queryByText('Practice areas')).toBeNull();
    expect(container.textContent).not.toContain('[');
  });
});
