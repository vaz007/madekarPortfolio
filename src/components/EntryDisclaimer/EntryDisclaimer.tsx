import { resolveFlags } from '@/config/flags';
import { DisclaimerDialog } from './DisclaimerDialog';

export function EntryDisclaimer() {
  return resolveFlags().entryDisclaimer ? <DisclaimerDialog /> : null;
}
