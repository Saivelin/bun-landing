export const orbFloat = {
  animate: { y: [0, -25, 0], scale: [1, 1.06, 1], rotate: [0, 3, 0] },
  transition: { duration: 7, repeat: Infinity, ease: 'easeInOut' as const },
};

export const ctaContent = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true } as const,
  transition: { duration: 0.6 },
};

export const platformsContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
  viewport: { once: true } as const,
};

export const platformItem = {
  initial: { opacity: 0, y: 15 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.4 },
};
