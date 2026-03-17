'use client';

import { motion } from 'motion/react';
import { Skeleton } from '@/shared/ui/skeleton';
import type { SectionHeadingProps } from './model/types';
import { sectionHeadingAnimation } from './animations';
import s from './SectionHeading.module.scss';

export function SectionHeading(_props: SectionHeadingProps) {
  return (
    <motion.div {...sectionHeadingAnimation} className={s.wrapper}>
      <div className={s.title}>
        <Skeleton variant="text" width="60%" height="3.75rem" />
      </div>
      <div className={s.description}>
        <Skeleton variant="text" width="80%" height="1.125rem" />
      </div>
    </motion.div>
  );
}
