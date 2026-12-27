import { resolveFlags } from '@/config/flags';
import { createInviteHandler } from './handler';

export const runtime = 'nodejs';

// Single-use codes need durable storage, which this project does not have yet.
// Until a store is supplied every code is refused.
export const POST = createInviteHandler({
  enabled: () => resolveFlags().inviteAppointments,
  env: () => process.env,
  store: null,
});
