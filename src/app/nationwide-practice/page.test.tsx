import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import NationwidePage from './page';

afterEach(() => vi.unstubAllEnvs());

describe('nationwide page', () => {
  test('is not found while the flag is off', () => {
    vi.stubEnv('SITE_MODE', 'publish');

    expect(() => NationwidePage()).toThrow();
  });

  test('gives the map facts in text beside the map', () => {
    vi.stubEnv('SITE_MODE', 'review');
    vi.stubEnv('REVIEW_FLAGS', 'nationwideContent');

    render(<NationwidePage />);

    expect(screen.getByRole('img', { name: /Mumbai/ })).toBeInTheDocument();
    expect(screen.getByRole('table')).toHaveTextContent('Bombay High Court');
    expect(screen.getByText(/The rings are illustrative/)).toBeInTheDocument();
  });
});
