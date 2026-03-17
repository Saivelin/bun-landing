import type { LogoProps } from './model/types';
import { Skeleton } from '@/shared/ui/skeleton';
import s from './Logo.module.scss';

export function Logo({ size = 32, nameSize = 'sm' }: LogoProps) {
  return (
    <div className={s.logo}>
      <Skeleton variant="circle" width={size} height={size} />
      <Skeleton
        variant="text"
        width={nameSize === 'md' ? '8rem' : '7rem'}
        height={nameSize === 'md' ? '1.25rem' : '1.125rem'}
      />
    </div>
  );
}
