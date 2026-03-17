'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { Button, Typography, Skeleton } from '@/shared/ui';
import { STATS } from '../config/stats';
import {
  heroTitle,
  heroSubtitle,
  heroDescription,
  heroActions,
  heroIcon,
  orbRedAnimation,
  orbOrangeAnimation,
  orbRedFloat,
  orbOrangeFloat,
  statsContainer,
  statItem,
} from './animations';
import s from './Hero.module.scss';

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className={s.hero}>
      <div className={s.bg}>
        <div className={s.bgOrange} />
        <div className={s.bgRed} />
      </div>

      <motion.div {...orbRedAnimation} className={s.orbRed}>
        <motion.div {...orbRedFloat} style={{ width: '100%', height: '100%' }} />
      </motion.div>
      <motion.div {...orbOrangeAnimation} className={s.orbOrange}>
        <motion.div {...orbOrangeFloat} style={{ width: '100%', height: '100%' }} />
      </motion.div>

      <div className={s.content}>
        <motion.div style={{ y, opacity }}>
          <motion.div {...heroIcon} className={s.iconWrapper}>
            <div className={s.iconContainer}>
              <div className={s.iconGlow} />
              <Skeleton variant="rect" width="100%" height="100%" />
            </div>
          </motion.div>

          <motion.div {...heroTitle}>
            <Typography variant="h1" className={s.title}>
              <Skeleton variant="text" width="70%" height="6rem" />
            </Typography>
          </motion.div>
          <motion.div {...heroSubtitle}>
            <Typography variant="subtitle" className={s.subtitle}>
              <Skeleton variant="text" width="50%" height="1.875rem" />
            </Typography>
          </motion.div>
          <motion.div {...heroDescription}>
            <Typography variant="bodyLg" className={s.description}>
              <Skeleton variant="text" width="90%" height="1.25rem" />
            </Typography>
          </motion.div>

          <motion.div {...heroActions} className={s.actions}>
            <Button className={s.primaryBtn}>
              <span className={s.btnContent}>
                <Skeleton variant="text" width="8rem" height="1rem" />
                <Skeleton variant="circle" width="1.25rem" height="1.25rem" />
              </span>
            </Button>
            <Button variant="secondary">
              <Skeleton variant="text" width="8rem" height="1rem" />
            </Button>
          </motion.div>
        </motion.div>

        <motion.div {...statsContainer} className={s.stats}>
          {STATS.map((_stat, i) => (
            <motion.div key={i} {...statItem} className={s.stat}>
              <Typography variant="h3" color="gradientAccent" as="div" className={s.statValue}>
                <Skeleton variant="text" width="4rem" height="2.25rem" />
              </Typography>
              <Typography variant="caption" as="div">
                <Skeleton variant="text" width="6rem" height="0.875rem" />
              </Typography>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
