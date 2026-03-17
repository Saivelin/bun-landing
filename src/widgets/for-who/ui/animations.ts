export const cardContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.12 } },
  viewport: { once: true, margin: '-100px' } as const,
};

export const cardItem = {
  initial: { opacity: 0, scale: 0.9 },
  whileInView: { opacity: 1, scale: 1 },
  transition: { duration: 0.5 },
};

export const cardHover = {
  whileHover: { y: -5 },
  transition: { type: 'spring' as const, stiffness: 300, damping: 20 },
};
