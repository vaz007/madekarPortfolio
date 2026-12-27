import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { AppointmentScheduler, type SchedulerProps } from './AppointmentScheduler';
import { SCRIPT_SRC } from './calendly';

const URL_OK = 'https://calendly.com/fake-fixture/meeting';
const base: SchedulerProps = { access: 'public', url: URL_OK, telephone: '[FIRM TELEPHONE]', details: ['[MEETING LENGTH]'] };
const script = () => document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
const message = (origin: string, data: unknown) =>
  act(() => void window.dispatchEvent(new MessageEvent('message', { origin, data })));
const view = () => document.querySelector('[data-view]')!.getAttribute('data-view');
const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  delete window.Calendly;
  document.querySelectorAll('script').forEach((s) => s.remove());
});

describe('AppointmentScheduler', () => {
  test('is off without a Calendly link and loads no script', () => {
    render(<AppointmentScheduler {...base} url="" />);

    expect(view()).toBe('off');
    expect(screen.getByRole('heading', { name: 'Online scheduling is not offered' })).toBeInTheDocument();
    expect(script()).toBeNull();
  });

  test('loads the official script and is ready only on a Calendly message', () => {
    const init = vi.fn();
    render(<AppointmentScheduler {...base} />);
    window.Calendly = { initInlineWidget: init };
    fireEvent.load(script()!);

    message('https://evil.example', { event: 'calendly.event_type_viewed' });
    message('https://calendly.com', { event: 'other' });
    const before = view();
    message('https://calendly.com', { event: 'calendly.event_type_viewed' });

    expect(init).toHaveBeenCalledWith(expect.objectContaining({ url: URL_OK }));
    expect(before).toBe('loading');
    expect(view()).toBe('ready');
    expect(document.body.textContent).not.toMatch(/booked|Loading available times/i);
  });

  test('shows the error state after 8 seconds and retries', async () => {
    render(<AppointmentScheduler {...base} />);

    await wait(7999);
    const before = view();
    await wait(1);
    const failed = view();
    const removed = script() === null;
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect([before, failed, removed]).toEqual(['loading', 'error', true]);
    expect(view()).toBe('loading');
    expect(script()).not.toBeNull();
  });

  test('fails at once when the script is blocked, and reuses a loaded Calendly', () => {
    const { unmount } = render(<AppointmentScheduler {...base} />);
    fireEvent.error(script()!);
    expect(view()).toBe('error');
    unmount();
    const init = vi.fn();
    window.Calendly = { initInlineWidget: init };

    render(<AppointmentScheduler {...base} />);

    expect(init).toHaveBeenCalledTimes(1);
    expect(script()).toBeNull();
  });

  test('waits for the page to load before adding the script', () => {
    const ready = vi.spyOn(document, 'readyState', 'get').mockReturnValue('loading');
    render(<AppointmentScheduler {...base} />);
    const early = script();
    fireEvent.load(window);

    expect(early).toBeNull();
    expect(script()).not.toBeNull();
    ready.mockRestore();
  });

  test('shows the unavailable state when paused', () => {
    render(<AppointmentScheduler {...base} paused telephone={null} details={[]} />);

    expect(screen.getByRole('heading', { name: 'No times are open at present' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contact details' })).toHaveAttribute('href', '/contact');
  });
});

describe('invitation access', () => {
  const invite: SchedulerProps = { ...base, access: 'invite' };
  const submit = async (code: string) => {
    fireEvent.change(screen.getByLabelText('Invitation code'), { target: { value: code } });
    await act(async () => void fireEvent.click(screen.getByRole('button', { name: 'Check code' })));
  };

  test.each([
    ['a refusal', () => Promise.resolve(new Response('{}', { status: 403 }))],
    ['a foreign link', () => Promise.resolve(Response.json({ url: 'https://evil.example/x' }))],
    ['a network failure', () => Promise.reject(new Error('offline'))],
  ])('marks the field invalid after %s', async (_name, respond) => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubGlobal('fetch', vi.fn(respond));
    render(<AppointmentScheduler {...invite} />);

    await submit('fake-code');

    expect(screen.getByLabelText('Invitation code')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('No code? Please telephone the chambers.');
    expect(script()).toBeNull();
  });

  test('does not call the server for an empty code', async () => {
    const fetcher = vi.fn();
    vi.stubGlobal('fetch', fetcher);
    render(<AppointmentScheduler {...invite} />);

    await submit('   ');

    expect(fetcher).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  test('opens the scheduler once the server returns the link', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(Response.json({ url: URL_OK }))));
    render(<AppointmentScheduler {...invite} />);

    await submit('fake-code');

    expect(view()).toBe('loading');
    expect(script()).not.toBeNull();
  });
});
