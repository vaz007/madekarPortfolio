import { render, screen } from '@testing-library/react';
import { Hero } from './Hero';

describe('Hero', () => {
  it('renders the five text lines from the copy deck', () => {
    const { container } = render(<Hero />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Madekar & Company');
    for (const text of ['ESTABLISHED 1963', 'Civil Litigation & Dispute Resolution', /Practising before the Bombay High Court/]) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
    expect(container.querySelector('h1 .brk')).toHaveTextContent('Company');
  });

  it('keeps the scene decorative and has no pause control', () => {
    const { container } = render(<Hero />);
    expect(container.querySelector('canvas')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('button')).toBeNull();
  });
});
