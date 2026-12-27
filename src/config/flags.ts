export const flags = {
  // On as soon as the firm's public Calendly address is set.
  publicAppointments: Boolean(process.env.NEXT_PUBLIC_CALENDLY_URL?.trim()),
  inviteAppointments: false, // independent of the public flag
  legalInsights: false,
  litigationProcess: false,
  practiceDescriptions: false,
  nationwideContent: false,
  heritageTimeline: false, // on once two milestones are verified
  entryDisclaimer: false,
  additionalProfiles: false,
};

export type Flag = keyof typeof flags;
export type Flags = Record<Flag, boolean>;

/**
 * Every flag above stays off. A local review build may preview held work with
 * REVIEW_FLAGS=all or REVIEW_FLAGS=name,name. A publication build ignores it.
 */
export function resolveFlags(env: Record<string, string | undefined> = process.env): Flags {
  const requested = env.SITE_MODE === 'review' ? (env.REVIEW_FLAGS ?? '').split(',').map((s) => s.trim()) : [];
  const names = Object.keys(flags) as Flag[];
  return Object.fromEntries(
    names.map((name) => [name, flags[name] || requested.includes('all') || requested.includes(name)]),
  ) as Flags;
}
