import { fireEvent, render, screen, within } from '@testing-library/react';
import { advocates } from '@/content/advocates';
import { AdvocateDirectory } from './AdvocateDirectory';
import { toDirectoryEntry } from './data';

const entries = advocates.map((a) => toDirectoryEntry(a, true));
const buttons = () => screen.getAllByRole('button', { name: 'Show summary' });

test('lists each advocate with summary button and full profile link', () => {
  render(<AdvocateDirectory advocates={entries} />);
  expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(2);
  expect(buttons()).toHaveLength(2);
  expect(screen.getAllByRole('link', { name: 'Full profile' })[1]).toHaveAttribute('href', '/advocates/devika-madekar');
});

test('opens a summary, moves focus to it, and Close summary returns focus', () => {
  render(<AdvocateDirectory advocates={entries} />);
  fireEvent.click(buttons()[1]!);
  const heading = screen.getByRole('heading', { name: 'Devika Madekar' });
  expect(heading).toHaveFocus();
  const item = heading.closest('li')!;
  expect(within(item).getByText('[CONFIRMED PRACTICE AREAS]')).toBeInTheDocument();
  expect(within(item).getByText('Areas of practice')).toBeInTheDocument();
  expect(within(item).getByText('[QUALIFICATIONS]')).toBeInTheDocument();
  expect(screen.getAllByRole('img', { name: 'Devika Madekar' })).toHaveLength(1);
  fireEvent.click(screen.getByRole('button', { name: 'Close summary' }));
  expect(screen.queryByText('[QUALIFICATIONS]')).not.toBeInTheDocument();
  expect(buttons()[1]).toHaveFocus();
});

test('Escape closes and returns focus; other keys do nothing', () => {
  render(<AdvocateDirectory advocates={entries} />);
  fireEvent.click(buttons()[0]!);
  fireEvent.keyDown(document, { key: 'a' });
  expect(screen.getByRole('button', { name: 'Close summary' })).toBeInTheDocument();
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.queryByRole('button', { name: 'Close summary' })).not.toBeInTheDocument();
  expect(buttons()[0]).toHaveFocus();
});

test('omits empty summary facts', () => {
  render(<AdvocateDirectory advocates={[{ slug: 'x', name: 'X', summary: {}, otherRoles: [] }]} />);
  fireEvent.click(buttons()[0]!);
  expect(screen.queryByText('Areas of practice')).not.toBeInTheDocument();
  expect(screen.queryByText('Qualifications')).not.toBeInTheDocument();
});
