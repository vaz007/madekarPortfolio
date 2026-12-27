import { render, screen } from '@testing-library/react';
import { HeritageTimeline } from './HeritageTimeline';

const view = vi.hoisted(() => ({ inView: false, reduced: false }));
vi.mock('motion/react', async (original) => ({
  ...(await original<typeof import('motion/react')>()),
  useInView: () => view.inView,
  useReducedMotion: () => view.reduced,
}));

const items = [
  { year: '1963', title: 'First', text: 'a', open: false },
  { year: '[YEAR]', title: 'Mid', open: true },
];

beforeEach(() => Object.assign(view, { inView: false, reduced: false }));

test('renders nothing under two entries', () => {
  const { container } = render(<HeritageTimeline items={items.slice(0, 1)} />);
  expect(container).toBeEmptyDOMElement();
});

test('is an ordered list with all text present and visible', () => {
  render(<HeritageTimeline items={items} />);
  expect(screen.getByRole('list').tagName).toBe('OL');
  expect(screen.getAllByRole('listitem')).toHaveLength(2);
  expect(screen.getByRole('heading', { level: 2, name: 'The firm since 1963' })).toBeInTheDocument();
  expect(screen.getByText('Mid')).toBeVisible();
  expect(screen.getAllByRole('listitem')[1]).toHaveClass('open');
});

test.each([
  [true, false],
  [true, true],
])('keeps content when in view (inView %s, reduced %s)', (inView, reduced) => {
  Object.assign(view, { inView, reduced });
  render(<HeritageTimeline items={items} />);
  expect(screen.getByText('First')).toBeVisible();
});
