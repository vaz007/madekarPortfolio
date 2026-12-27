import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { EntryDisclaimer } from './EntryDisclaimer';

const route = vi.hoisted(() => ({ path: '/' }));
vi.mock('next/navigation', () => ({ usePathname: () => route.path }));

beforeAll(() => {
  // jsdom has no modal dialog support.
  HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); this.querySelector('button')?.focus(); };
  HTMLDialogElement.prototype.close = function () { this.removeAttribute('open'); this.dispatchEvent(new Event('close')); };
});
beforeEach(() => { route.path = '/'; vi.stubEnv('SITE_MODE', 'review'); vi.stubEnv('REVIEW_FLAGS', 'entryDisclaimer'); });
afterEach(() => vi.unstubAllEnvs());

const dialog = () => document.querySelector('dialog')!;
const accept = () => screen.getByRole('button', { name: 'I understand, continue' });

describe('EntryDisclaimer', () => {
  it('renders nothing while the flag is off', () => {
    vi.stubEnv('REVIEW_FLAGS', '');
    render(<EntryDisclaimer />);
    expect(document.querySelector('dialog')).toBeNull();
  });

  it('opens with focus inside and returns focus after acceptance', () => {
    const opener = document.body.appendChild(document.createElement('button'));
    opener.focus();
    render(<EntryDisclaimer />);
    expect(dialog()).toHaveAttribute('open');
    expect(accept()).toHaveFocus();
    fireEvent.click(accept());
    expect(dialog()).not.toHaveAttribute('open');
    expect(opener).toHaveFocus();
    opener.remove();
  });

  it('does not treat Escape as acceptance', () => {
    render(<EntryDisclaimer />);
    const cancel = new Event('cancel', { cancelable: true });
    fireEvent(dialog(), cancel);
    expect(cancel.defaultPrevented).toBe(true);
    dialog().close(); // a browser may force-close on a repeated Escape
    expect(dialog()).toHaveAttribute('open');
  });

  it('stays closed on /legal and returns after leaving it unaccepted', () => {
    route.path = '/legal';
    const { rerender } = render(<EntryDisclaimer />);
    expect(dialog()).not.toHaveAttribute('open');
    route.path = '/about';
    rerender(<EntryDisclaimer />);
    expect(dialog()).toHaveAttribute('open');
    route.path = '/legal';
    rerender(<EntryDisclaimer />);
    expect(dialog()).not.toHaveAttribute('open');
  });

  it('does not store the choice', () => {
    const set = vi.spyOn(Storage.prototype, 'setItem');
    render(<EntryDisclaimer />);
    fireEvent.click(accept());
    expect(set).not.toHaveBeenCalled();
    expect(document.cookie).toBe('');
  });
});
