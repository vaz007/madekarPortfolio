import type { Firm, Location, Review } from './types';

// Nothing here is approved. Only the firm's written confirmation changes a status.
export const firm: Firm = {
  status: 'proposed',
  name: 'Madekar & Company',
  established: 1963,
  founder: { name: 'Bhanudas B. Madekar', history: '[FOUNDING HISTORY: 80 TO 120 WORDS, WRITTEN OR APPROVED BY THE FIRM]' },
  address: '[CHAMBERS ADDRESS]',
  telephone: '[FIRM TELEPHONE]',
  email: '[FIRM EMAIL]',
  hours: '[CHAMBER HOURS]',
};

export const pinCode = '[PIN CODE]';

export const visiting = {
  status: 'proposed' as Review['status'],
  station: '[NEAREST STATION]',
  access: '[LIFT AND STEP-FREE ACCESS]',
  visits: '[VISITING ARRANGEMENTS]',
};

export const privacy = {
  status: 'proposed' as Review['status'],
  contact: '[PRIVACY CONTACT]',
  retention: '[RETENTION PERIOD]',
};

export const appointment = {
  status: 'proposed' as Review['status'],
  length: '[MEETING LENGTH]',
  place: '[IN CHAMBERS OR BY VIDEO]',
};

export const base: Location = { status: 'proposed', name: 'Mumbai', lonLat: [72.8777, 19.076], kind: 'base' };

/** Approval of the running text in content/copy.ts. No line is approved. */
export const copyReview: Review = { status: 'proposed' };
