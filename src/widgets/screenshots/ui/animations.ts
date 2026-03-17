export const cardContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true, margin: '-100px' } as const,
};

export const cardItem = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export const videoSection = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true } as const,
  transition: { duration: 0.6, delay: 0.3 },
};

export const playPulse = {
  animate: {
    scale: [1, 1.08, 1],
    boxShadow: [
      '0 0 0 0 rgba(202, 138, 4, 0.4)',
      '0 0 0 20px rgba(202, 138, 4, 0)',
      '0 0 0 0 rgba(202, 138, 4, 0)',
    ],
  },
  transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' as const },
};
