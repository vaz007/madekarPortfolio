import { render, screen } from '@testing-library/react';
import { advocates } from '@/content/advocates';
import type { Advocate } from '@/content/types';
import { AdvocateProfile } from './AdvocateProfile';

const [mukund, devika] = advocates as [Advocate, Advocate];
const groups = ['Areas of practice', 'Qualifications', 'Enrolment', 'Membership'];

test('review mode shows all four groups, placeholders, declaration and the other advocate', () => {
  const { container } = render(<AdvocateProfile advocate={mukund} others={[devika]} review />);
  expect(screen.getByRole('heading', { level: 1, name: 'Mukund Madekar' })).toBeInTheDocument();
  groups.forEach((name) => expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument());
  expect(screen.getByText('[NUMBER], [DATE]')).toBeInTheDocument();
  expect(screen.getByText(/the information on this page is true. \[SIGNED DECLARATION, DATE\]/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'View profile' })).toHaveAttribute('href', '/advocates/devika-madekar');
  expect(screen.getByRole('link', { name: 'Our advocates' })).toHaveAttribute('href', '/advocates');
  expect(container.querySelector('a[href^="tel:"], a[href^="mailto:"]')).toBeNull();
});

test('publication mode renders no bracketed text and no empty groups', () => {
  const { container } = render(<AdvocateProfile advocate={{ ...mukund, status: 'approved' }} others={[]} review={false} />);
  expect(container.textContent).not.toContain('[');
  groups.forEach((name) => expect(screen.queryByRole('heading', { name })).not.toBeInTheDocument());
  expect(screen.queryByText(/Declaration/)).not.toBeInTheDocument();
  expect(screen.queryByText('Telephone')).not.toBeInTheDocument();
});

test('real values render with tel and mailto links', () => {
  const real: Advocate = {
    ...mukund, status: 'approved', biography: 'Bio.', telephone: '+91 22 0000 0000', email: 'a@example.com',
    professionalQualifications: ['LL.B'], enrolmentNumber: 'N1', barAssociation: 'Assoc',
  };
  render(<AdvocateProfile advocate={real} others={[]} review={false} />);
  expect(screen.getByRole('link', { name: '+91 22 0000 0000' })).toHaveAttribute('href', 'tel:+912200000000');
  expect(screen.getByRole('link', { name: 'a@example.com' })).toHaveAttribute('href', 'mailto:a@example.com');
  expect(screen.getByText('N1')).toBeInTheDocument();
  expect(screen.getByText('Professional')).toBeInTheDocument();
  expect(screen.queryByText('Academic')).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Membership' })).toBeInTheDocument();
});
