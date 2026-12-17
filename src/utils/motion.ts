import type { Transition, Variants } from 'motion/react';

/** Smooth editorial deceleration curve (ease-out expo) */
export const EXPO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SOFT_TRANSITION: Transition = {
  duration: 0.75,
  ease: EXPO_EASE
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15
} as const;

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EXPO_EASE }
  }
};

export const maskLineVariants: Variants = {
  hidden: { y: '105%', opacity: 0 },
  visible: (delay = 0) => ({
    y: '0%',
    opacity: 1,
    transition: { duration: 0.85, ease: EXPO_EASE, delay }
  })
};

export const staggerParentVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08
    }
  }
};
