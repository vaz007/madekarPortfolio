import { render, screen } from '@testing-library/react';
import { advocates } from '@/content/advocates';
import { AdvocateCard } from './AdvocateCard';

const advocate = advocates[0]!;

test('shows portrait frame, name as h3, role and profile link', () => {
  render(<AdvocateCard advocate={advocate} />);
  expect(screen.getByText('Portrait: Mukund Madekar')).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: 'Mukund Madekar' })).toBeInTheDocument();
  expect(screen.getByText('Advocate')).toBeInTheDocument();
  const link = screen.getByRole('link', { name: 'View profile' });
  expect(link).toHaveAttribute('href', '/advocates/mukund-madekar');
  expect(link).toHaveAccessibleDescription('Mukund Madekar');
});

test('renders the supplied portrait with the name as alt text', () => {
  render(<AdvocateCard advocate={{ ...advocate, portrait: { src: '/images/p.jpg', alt: '', source: 's' } }} />);
  expect(screen.getByRole('img', { name: 'Mukund Madekar' })).toBeInTheDocument();
});
