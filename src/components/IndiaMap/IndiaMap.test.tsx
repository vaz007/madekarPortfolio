import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { IndiaMap } from './IndiaMap';

type Options = { delay: number; duration: number; onUpdate: (v: number) => void; onComplete: () => void };
const motion = vi.hoisted(() => ({ animate: vi.fn(), inView: vi.fn(), stop: vi.fn() }));
vi.mock('motion/react', () => ({ animate: motion.animate, inView: motion.inView }));

const radii = (root: HTMLElement) => [...root.querySelectorAll('[data-ring]')].map((c) => c.getAttribute('r'));
const reduced = (matches: boolean) => vi.spyOn(window, 'matchMedia').mockReturnValue({ matches } as MediaQueryList);

beforeEach(() => {
  vi.restoreAllMocks();
  motion.animate.mockReset().mockReturnValue({ stop: motion.stop });
  motion.inView.mockReset().mockReturnValue(motion.stop);
});

describe('IndiaMap', () => {
  test('renders one labelled map with three rings at rest and Mumbai only', () => {
    const { container } = render(<IndiaMap />);

    expect(screen.getByRole('img', { name: /Mumbai marked as the firm’s base/ })).toBeInTheDocument();
    expect(radii(container)).toEqual(['150', '300', '450']);
    expect([...container.querySelectorAll('text')].map((t) => t.textContent)).toEqual(['Mumbai']);
  });

  test('expands the rings once at 45% in view, staggered, ending at the rest radius', () => {
    const { container, unmount } = render(<IndiaMap />);
    const [, onEnter, options] = motion.inView.mock.calls[0]!;

    const returned = onEnter();
    const calls = motion.animate.mock.calls.map((c) => c[2] as Options);
    calls[0]!.onUpdate(0.5);
    const midway = radii(container)[0];
    calls.forEach((c) => c.onComplete());

    expect(options).toEqual({ amount: 0.45 });
    expect(returned).toBeUndefined();
    expect(calls.map((c) => [c.duration, c.delay])).toEqual([[1.8, 0], [1.8, 0.25], [1.8, 0.5]]);
    expect(midway).toBe('75.0');
    expect(radii(container)).toEqual(['150', '300', '450']);
    unmount();
    expect(motion.stop).toHaveBeenCalled();
  });

  test('leaves the rings at rest with reduced motion', () => {
    reduced(true);

    const { container } = render(<IndiaMap />);

    expect(motion.inView).not.toHaveBeenCalled();
    expect(radii(container)).toEqual(['150', '300', '450']);
  });
});
