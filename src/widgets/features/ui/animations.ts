export const bgIconRight = {
  initial: { opacity: 0, rotate: -20 },
  whileInView: { opacity: 0.03, rotate: 0 },
  viewport: { once: true } as const,
  transition: { duration: 1.5 },
};

export const bgIconLeft = {
  initial: { opacity: 0, rotate: 20 },
  whileInView: { opacity: 0.03, rotate: 0 },
  viewport: { once: true } as const,
  transition: { duration: 1.5 },
};

export const cardContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.12 } },
  viewport: { once: true, margin: '-100px' } as const,
};

export const cardItem = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export const cardHover = {
  whileHover: { y: -5 },
  transition: { type: 'spring' as const, stiffness: 300, damping: 20 },
};
