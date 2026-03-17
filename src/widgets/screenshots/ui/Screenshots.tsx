'use client';

import { motion } from 'motion/react';
import { SectionHeading, Typography, Skeleton } from '@/shared/ui';
import { SCREENSHOTS } from '../config/screenshots';
import { cardContainer, cardItem, videoSection, playPulse } from './animations';
import s from './Screenshots.module.scss';

export function Screenshots() {
  return (
    <section id="screenshots" className={s.section}>
      <div className={s.container}>
        <SectionHeading />

        <motion.div {...cardContainer} className={s.grid}>
          {SCREENSHOTS.map((_screenshot, i) => (
            <motion.div key={i} {...cardItem}>
              <div className={s.card}>
                <div className={s.imageWrapper}>
                  <Skeleton variant="rect" width="100%" height="100%" />
                  <div className={s.imageOverlay} />
                </div>
                <div className={s.cardContent}>
                  <Typography variant="h3" className={s.cardTitle}>
                    <Skeleton variant="text" width="60%" height="1.25rem" />
                  </Typography>
                  <Typography variant="caption" color="secondary">
                    <Skeleton variant="text" width="80%" height="0.875rem" />
                  </Typography>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div {...videoSection} className={s.videoWrapper}>
          <div className={s.video}>
            <div className={s.videoInner}>
              <div className={s.videoContent}>
                <motion.div {...playPulse} className={s.playBtn}>
                  <Skeleton variant="circle" width="2.5rem" height="2.5rem" />
                </motion.div>
                <Typography variant="caption">
                  <Skeleton variant="text" width="10rem" height="0.875rem" />
                </Typography>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
