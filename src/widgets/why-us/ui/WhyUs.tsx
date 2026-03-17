'use client';

import { motion } from 'motion/react';
import { SectionHeading, Typography, Skeleton } from '@/shared/ui';
import { BENEFITS } from '../config/benefits';
import { bgIconAnimation, cardContainer, cardItem, cardHover } from './animations';
import s from './WhyUs.module.scss';

export function WhyUs() {
  return (
    <section className={s.section}>
      <motion.div {...bgIconAnimation} className={s.bgIcon} aria-hidden="true">
        <Skeleton variant="rect" width="100%" height="100%" />
      </motion.div>

      <div className={s.container}>
        <SectionHeading />

        <motion.div {...cardContainer} className={s.grid}>
          {BENEFITS.map((_benefit, i) => (
            <motion.div key={i} {...cardItem} {...cardHover}>
              <div className={s.card}>
                <div className={s.cardInner}>
                  <div className={s.icon}>
                    <Skeleton variant="circle" width="1.75rem" height="1.75rem" />
                  </div>
                  <div>
                    <Typography variant="h3" className={s.title}>
                      <Skeleton variant="text" width="60%" height="1.5rem" />
                    </Typography>
                    <Typography variant="body">
                      <Skeleton variant="text" width="100%" height="1rem" />
                    </Typography>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
