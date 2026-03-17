'use client';

import { motion } from 'motion/react';
import { Button, Logo, Typography, Skeleton } from '@/shared/ui';
import s from './not-found.module.scss';

const stagger = {
  initial: 'hidden',
  animate: 'visible',
  variants: {
    visible: { transition: { staggerChildren: 0.15 } },
  },
};

const fadeUp = {
  variants: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  },
};

export default function NotFound() {
  return (
    <div className={s.page}>
      <div className={s.orb} />

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={s.logo}
      >
        <Logo size={32} nameSize="sm" />
      </motion.div>

      <motion.div {...stagger} className={s.content}>
        <motion.div {...fadeUp}>
          <Typography variant="h1" as="span" className={s.code}>
            <Skeleton variant="text" width="12rem" height="8rem" />
          </Typography>
        </motion.div>

        <motion.div {...fadeUp}>
          <Typography variant="h2" color="white" className={s.title}>
            <Skeleton variant="text" width="16rem" height="3rem" />
          </Typography>
        </motion.div>

        <motion.div {...fadeUp}>
          <Typography variant="bodyLg" className={s.description}>
            <Skeleton variant="text" width="24rem" height="1.25rem" />
          </Typography>
        </motion.div>

        <motion.div {...fadeUp} className={s.buttonWrapper}>
          <Button href="/" size="lg">
            <span className={s.btnContent}>
              <Skeleton variant="circle" width="1.25rem" height="1.25rem" />
              <Skeleton variant="text" width="10rem" height="1rem" />
            </span>
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
