'use client';

import { motion } from 'motion/react';
import { Button, Typography, Skeleton } from '@/shared/ui';
import { PLATFORMS } from '../config/platforms';
import { orbFloat, ctaContent, platformsContainer, platformItem } from './animations';
import s from './CTA.module.scss';

export function CTA() {
  return (
    <section className={s.section}>
      <div className={s.bg}>
        <div className={s.bgRadial} />
      </div>

      <motion.div {...orbFloat} className={s.orb} />

      <div className={s.container}>
        <motion.div {...ctaContent}>
          <Typography variant="h2" className={s.title}>
            <Skeleton variant="text" width="70%" height="4.5rem" />
          </Typography>
          <Typography variant="bodyLg" className={s.description}>
            <Skeleton variant="text" width="80%" height="1.5rem" />
          </Typography>

          <div className={s.actions}>
            <Button size="lg" className={s.downloadBtn}>
              <span className={s.btnContent}>
                <Skeleton variant="circle" width="1.25rem" height="1.25rem" />
                <Skeleton variant="text" width="9rem" height="1rem" />
                <Skeleton variant="circle" width="1.25rem" height="1.25rem" />
              </span>
            </Button>
            <Button variant="secondary" size="lg">
              <Skeleton variant="text" width="9rem" height="1rem" />
            </Button>
          </div>

          <motion.div {...platformsContainer} className={s.platforms}>
            {PLATFORMS.map((_platform, i) => (
              <motion.div key={i} {...platformItem} className={s.platform}>
                <Skeleton variant="circle" width="1.25rem" height="1.25rem" />
                <Skeleton variant="text" width="3rem" height="0.875rem" />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
