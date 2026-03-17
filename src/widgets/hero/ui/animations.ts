export const heroTitle = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: 0.3 },
};

export const heroSubtitle = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: 0.5 },
};

export const heroDescription = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: 0.7 },
};

export const heroActions = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: 0.9 },
};

export const heroIcon = {
  initial: { opacity: 0, scale: 0.8, rotateZ: -10 },
  animate: { opacity: 1, scale: 1, rotateZ: 0 },
  transition: { duration: 0.8, type: 'spring' as const },
};

export const orbRedAnimation = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 1, delay: 0.2 },
};

export const orbOrangeAnimation = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 1, delay: 0.4 },
};

export const orbRedFloat = {
  animate: { y: [0, -20, 0], scale: [1, 1.05, 1] },
  transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' as const },
};

export const orbOrangeFloat = {
  animate: { y: [0, 15, 0], scale: [1, 1.03, 1] },
  transition: { duration: 8, repeat: Infinity, ease: 'easeInOut' as const },
};

export const statsContainer = {
  initial: {},
  animate: { transition: { staggerChildren: 0.15, delayChildren: 0.8 } },
};

export const statItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};
