import type { Milestone } from './types';

const open = (): Milestone => ({
  status: 'proposed',
  year: 0, // 0 renders as [YEAR]
  title: '[VERIFIED MILESTONE]',
  text: '[ONE SENTENCE AND ITS SOURCE]',
  source: '',
});

/** Entries between 1963 and today. None is verified. */
export const milestones: Milestone[] = [open(), open(), open()];
