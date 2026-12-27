import { useReducedMotion } from 'motion/react';
import { EASE_STANDARD, MENU } from '@/lib/motion';

/** Panel drop and item stagger for both menus. Instant with reduced motion. */
export function useMenuMotion() {
  const reduced = useReducedMotion();
  const time = (seconds: number) => (reduced ? 0 : seconds);
  return {
    panel: {
      initial: reduced ? false : { opacity: 0, y: -MENU.drop },
      animate: { opacity: 1, y: 0, transition: { duration: time(MENU.in), ease: EASE_STANDARD } },
      exit: { opacity: 0, transition: { duration: time(MENU.out), ease: EASE_STANDARD } },
    },
    item: (index: number) => ({
      initial: reduced ? false : { opacity: 0, y: MENU.drop },
      animate: { opacity: 1, y: 0 },
      transition: { duration: time(MENU.item), delay: time(index * MENU.itemStagger), ease: EASE_STANDARD },
    }),
  };
}
