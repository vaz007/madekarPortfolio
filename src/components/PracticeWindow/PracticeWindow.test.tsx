import { fireEvent, render, screen } from '@testing-library/react';
import { practiceAreas } from '@/content/practice-areas';
import { PracticeWindow } from './PracticeWindow';

const area = practiceAreas[0]!;
const animate = vi.fn();
const reduce = (matches: boolean) => vi.spyOn(window, 'matchMedia').mockReturnValue({ matches } as MediaQueryList);

beforeEach(() => { (SVGElement.prototype as unknown as { animate: unknown }).animate = animate; animate.mockClear(); });
afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks(); });

describe('PracticeWindow', () => {
  it('links to the area page, with the review tag only in review', () => {
    render(<PracticeWindow area={area} />);
    expect(screen.getByRole('link')).toHaveAttribute('href', '/practice-areas/civil-litigation');
    expect(screen.queryByText('Proposed, to confirm')).toBeNull();
    vi.stubEnv('SITE_MODE', 'review');
    render(<PracticeWindow area={area} />);
    expect(screen.getByText('Proposed, to confirm')).toBeInTheDocument();
  });

  it('redraws on hover and focus at most every 1.3 s', () => {
    reduce(false);
    const now = vi.spyOn(performance, 'now').mockReturnValue(5000);
    const { container } = render(<PracticeWindow area={area} />);
    const link = screen.getByRole('link');
    const count = container.querySelectorAll('path').length;
    fireEvent.pointerEnter(link);
    fireEvent.focus(link);
    expect(animate).toHaveBeenCalledTimes(count);
    expect(animate.mock.calls[1]?.[1]).toMatchObject({ duration: 700, delay: 30 });
    now.mockReturnValue(6300);
    fireEvent.focus(link);
    expect(animate).toHaveBeenCalledTimes(count * 2);
  });

  it('does not redraw with reduced motion', () => {
    reduce(true);
    render(<PracticeWindow area={area} />);
    fireEvent.pointerEnter(screen.getByRole('link'));
    expect(animate).not.toHaveBeenCalled();
  });
});
