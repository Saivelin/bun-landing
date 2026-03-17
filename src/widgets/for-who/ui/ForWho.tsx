'use client';

import { motion } from 'motion/react';
import { SectionHeading, Typography, Skeleton } from '@/shared/ui';
import { AUDIENCES } from '../config/audiences';
import { cardContainer, cardItem, cardHover } from './animations';
import s from './ForWho.module.scss';

export function ForWho() {
  return (
    <section id="for-who" className={s.section}>
      <div className={s.bgGradient} />

      <div className={s.container}>
        <SectionHeading />

        <motion.div {...cardContainer} className={s.grid}>
          {AUDIENCES.map((_audience, i) => (
            <motion.div key={i} {...cardItem} {...cardHover}>
              <div className={s.card}>
                <div className={s.icon}>
                  <Skeleton variant="circle" width="2rem" height="2rem" />
                </div>
                <Typography variant="h3" className={s.title}>
                  <Skeleton variant="text" width="50%" height="1.5rem" />
                </Typography>
                <Typography variant="body">
                  <Skeleton variant="text" width="100%" height="1rem" />
                </Typography>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
