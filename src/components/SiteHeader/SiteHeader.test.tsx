import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { domAnimation, LazyMotion } from 'motion/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SiteHeader } from './SiteHeader';

const route = vi.hoisted(() => ({ path: '/' }));
vi.mock('next/navigation', () => ({ usePathname: () => route.path }));

const ui = () => <LazyMotion features={domAnimation} strict><SiteHeader /></LazyMotion>;
const areasButton = () => screen.getByRole('button', { name: 'Practice Areas' });
const burger = () => screen.getByRole('button', { name: 'Menu' });
const review = (names = '') => { vi.stubEnv('SITE_MODE', 'review'); vi.stubEnv('REVIEW_FLAGS', names); };

beforeEach(() => { route.path = '/'; review(); });
afterEach(() => vi.unstubAllEnvs());

describe('nav gating', () => {
  it('shows only the always-on links when flags are off', () => {
    const { container } = render(ui());
    for (const name of ['About', 'Our Advocates', 'Contact']) expect(screen.getByRole('link', { name })).toBeInTheDocument();
    for (const name of ['Appointments', 'Legal insights', 'Nationwide Practice']) expect(screen.queryByRole('link', { name })).toBeNull();
    expect(container.querySelector('header')).not.toHaveClass('xl');
  });

  it('adds the appointments button, insights link and xl layout when enabled', () => {
    review('inviteAppointments,legalInsights,nationwideContent');
    const { container } = render(ui());
    expect(screen.getByRole('link', { name: 'Appointments' })).toHaveClass('btn', 'solid');
    expect(screen.getByRole('link', { name: 'Legal insights' })).toHaveAttribute('href', '/insights');
    expect(screen.getByRole('link', { name: 'Nationwide Practice' })).toBeInTheDocument();
    expect(container.querySelector('header')).toHaveClass('xl');
  });

  it('marks the current link, and a parent of the current page', () => {
    route.path = '/advocates';
    const { rerender } = render(ui());
    expect(screen.getByRole('link', { name: 'Our Advocates' })).toHaveAttribute('aria-current', 'page');
    route.path = '/advocates/devika-madekar';
    rerender(ui());
    expect(screen.getByRole('link', { name: 'Our Advocates' })).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current');
    route.path = '/practice-areas/writ-proceedings';
    rerender(ui());
    expect(areasButton()).toHaveAttribute('aria-current', 'true');
  });
});

describe('mega menu', () => {
  it('opens with the directory link and areas, and draws the focused area', () => {
    render(ui());
    fireEvent.click(areasButton());
    expect(areasButton()).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: 'View the directory' })).toHaveAttribute('href', '/practice-areas');
    const writ = screen.getByRole('link', { name: 'Writ Proceedings' });
    fireEvent.focus(writ);
    expect(document.querySelector('[data-art]')).toHaveAttribute('data-art', 'writ-proceedings');
    fireEvent.mouseEnter(screen.getByRole('link', { name: 'Civil Litigation' }));
    expect(document.querySelector('[data-art]')).toHaveAttribute('data-art', 'civil-litigation');
  });

  it('lists no unapproved areas in the publication build', () => {
    vi.stubEnv('SITE_MODE', 'publish');
    render(ui());
    fireEvent.click(areasButton());
    expect(screen.queryByRole('link', { name: 'Civil Litigation' })).toBeNull();
    expect(document.querySelector('[data-art]')).toBeNull();
  });

  it('closes on Escape and returns focus to the trigger', async () => {
    render(ui());
    fireEvent.click(areasButton());
    screen.getByRole('link', { name: 'View the directory' }).focus();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(areasButton()).toHaveAttribute('aria-expanded', 'false');
    expect(areasButton()).toHaveFocus();
    await waitFor(() => expect(screen.queryByRole('link', { name: 'View the directory' })).toBeNull());
  });

  it('closes on outside click, on focus leaving, on route change and on a second click', () => {
    const { rerender } = render(<>{ui()}<button>outside</button></>);
    const open = () => { fireEvent.click(areasButton()); expect(areasButton()).toHaveAttribute('aria-expanded', 'true'); };
    const closed = () => expect(areasButton()).toHaveAttribute('aria-expanded', 'false');
    const outside = screen.getByRole('button', { name: 'outside' });
    open(); fireEvent.pointerDown(outside); closed();
    open(); act(() => { areasButton().focus(); outside.focus(); }); closed();
    open(); route.path = '/about'; rerender(<>{ui()}<button>outside</button></>); closed();
    open(); fireEvent.click(areasButton()); closed();
    open(); fireEvent.click(screen.getByRole('link', { name: 'View the directory' })); closed();
  });
});

describe('mobile sheet', () => {
  it('opens with links and the note, and closes on Escape returning focus', () => {
    review('publicAppointments');
    render(ui());
    fireEvent.click(burger());
    const sheet = document.getElementById('mobile-menu')!;
    expect(within(sheet).getByRole('link', { name: 'Practice Areas' })).toHaveAttribute('href', '/practice-areas');
    expect(within(sheet).getByRole('link', { name: 'Appointments' })).toBeInTheDocument();
    expect(sheet).toHaveTextContent('Practising before the Bombay High Court.');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(burger()).toHaveAttribute('aria-expanded', 'false');
    expect(burger()).toHaveFocus();
  });

  it('closes when a link is followed', () => {
    render(ui());
    fireEvent.click(burger());
    fireEvent.click(within(document.getElementById('mobile-menu')!).getByRole('link', { name: 'About' }));
    expect(burger()).toHaveAttribute('aria-expanded', 'false');
  });
});
