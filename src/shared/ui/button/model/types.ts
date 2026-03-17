import type { HTMLMotionProps } from 'motion/react';

type ButtonBaseProps = {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'default' | 'lg';
};

type ButtonAsButton = ButtonBaseProps &
  Omit<HTMLMotionProps<'button'>, keyof ButtonBaseProps> & {
    href?: never;
  };

type ButtonAsLink = ButtonBaseProps &
  Omit<HTMLMotionProps<'a'>, keyof ButtonBaseProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;
