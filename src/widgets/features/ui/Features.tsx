'use client';

import { motion } from 'motion/react';
import clsx from 'clsx';
import { SectionHeading, Typography, Skeleton } from '@/shared/ui';
import { FEATURES } from '../config/features';
import { bgIconRight, bgIconLeft, cardContainer, cardItem, cardHover } from './animations';
import s from './Features.module.scss';

export function Features() {
  return (
    <section id="features" className={s.section}>
      <motion.div
        {...bgIconRight}
        className={clsx(s.bgIcon, s['bgIcon--topRight'])}
        aria-hidden="true"
      >
        <Skeleton variant="rect" width="100%" height="100%" />
      </motion.div>
      <motion.div
        {...bgIconLeft}
        className={clsx(s.bgIcon, s['bgIcon--bottomLeft'])}
        aria-hidden="true"
      >
        <Skeleton variant="rect" width="100%" height="100%" />
      </motion.div>

      <div className={s.container}>
        <SectionHeading />

        <motion.div {...cardContainer} className={s.grid}>
          {FEATURES.map((_feature, i) => (
            <motion.div key={i} {...cardItem} {...cardHover}>
              <div className={clsx(s.card, s[`card--${_feature.variant}`])}>
                <div className={clsx(s.glow, s[`glow--${_feature.variant}`])} />
                <div className={s.cardInner}>
                  <div className={clsx(s.icon, s[`icon--${_feature.variant}`])}>
                    <Skeleton variant="circle" width="1.75rem" height="1.75rem" />
                  </div>
                  <Typography variant="h3" className={s.cardTitle}>
                    <Skeleton variant="text" width="60%" height="1.5rem" />
                  </Typography>
                  <Typography variant="body">
                    <Skeleton variant="text" width="100%" height="1rem" />
                  </Typography>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
