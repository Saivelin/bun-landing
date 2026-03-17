'use client';

import { motion, type HTMLMotionProps } from 'motion/react';
import clsx from 'clsx';
import type { ButtonProps } from './model/types';
import s from './Button.module.scss';

const hoverTap = {
  whileHover: { scale: 1.03 },
  whileTap: { scale: 0.97 },
  transition: { type: 'spring' as const, stiffness: 400, damping: 17 },
};

export function Button({
  variant = 'primary',
  size = 'default',
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = clsx(s.button, s[`button--${variant}`], s[`button--${size}`], className);

  if ('href' in props && props.href) {
    const { href, rel, ...rest } = props as HTMLMotionProps<'a'> & { href: string };
    const isExternal = href.startsWith('http');
    const safeRel = rel ?? (isExternal ? 'noopener noreferrer' : undefined);

    return (
      <motion.a href={href} rel={safeRel} className={classes} {...hoverTap} {...rest}>
        {children}
      </motion.a>
    );
  }

  const { type, ...buttonRest } = props as HTMLMotionProps<'button'>;

  return (
    <motion.button
      type={type ?? 'button'}
      className={classes}
      {...hoverTap}
      {...buttonRest}
    >
      {children}
    </motion.button>
  );
}
