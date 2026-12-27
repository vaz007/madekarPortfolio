import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import AppointmentsPage from './page';

afterEach(() => vi.unstubAllEnvs());

const review = (flag: string) => {
  vi.stubEnv('SITE_MODE', 'review');
  vi.stubEnv('REVIEW_FLAGS', flag);
};

describe('appointments page', () => {
  test('is not found while both flags are off', () => {
    vi.stubEnv('SITE_MODE', 'publish');

    expect(() => AppointmentsPage()).toThrow();
  });

  test('asks for a code when only invitations are on, with no demonstration frame', () => {
    review('inviteAppointments');

    const { container } = render(<AppointmentsPage />);

    expect(screen.getByLabelText('Invitation code')).toBeInTheDocument();
    expect(screen.getByText('[MEETING LENGTH]')).toBeInTheDocument();
    expect(container.textContent).not.toMatch(/loads in this frame|Visual demonstration/);
  });

  test('is off for public booking without a link', () => {
    review('publicAppointments');
    vi.stubEnv('NEXT_PUBLIC_CALENDLY_URL', '');

    render(<AppointmentsPage />);

    expect(screen.getByText('Online scheduling is not offered')).toBeInTheDocument();
  });
});
