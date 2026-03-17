export const bgIconAnimation = {
  initial: { opacity: 0, scale: 0.5, rotate: -45 },
  whileInView: { opacity: 0.05, scale: 1, rotate: 0 },
  viewport: { once: true } as const,
  transition: { duration: 2 },
};

export const cardContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.15 } },
  viewport: { once: true, margin: '-100px' } as const,
};

export const cardItem = {
  initial: { opacity: 0, x: -30 },
  whileInView: { opacity: 1, x: 0 },
  transition: { duration: 0.5 },
};

export const cardHover = {
  whileHover: { y: -5 },
  transition: { type: 'spring' as const, stiffness: 300, damping: 20 },
};
