import clsx from 'clsx';
import type { SkeletonProps } from './model/types';
import s from './Skeleton.module.scss';

export function Skeleton({ width, height, variant = 'text', className }: SkeletonProps) {
  return (
    <span
      className={clsx(s.skeleton, s[`skeleton--${variant}`], className)}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}
