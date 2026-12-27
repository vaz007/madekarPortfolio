/** Values from specs/04-motion.md and tokens/design-tokens.json. */
export const EASE_STANDARD = [0.22, 0.7, 0.18, 1] as const;
export const PORTRAIT_SPRING = { type: 'spring', stiffness: 170, damping: 27 } as const;
export const HERO = { delay: 0.15, duration: 1.5, stagger: 0.05 } as const;
export const TIMELINE = { line: 1.4, marker: 0.45, markerStagger: 0.2, amount: 0.3 } as const;
export const WINDOW = { duration: 0.7, stagger: 0.03, cooldownMs: 1300 } as const;
export const RINGS = { duration: 1.8, stagger: 0.25, amount: 0.45 } as const;
export const MENU = { in: 0.28, drop: 8, item: 0.32, itemStagger: 0.03, out: 0.18 } as const;
export const portraitLayoutId = (slug: string) => `portrait-${slug}`;
