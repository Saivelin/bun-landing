import clsx from 'clsx';
import type { TypographyProps, TypographyVariant } from './model/types';
import s from './Typography.module.scss';

const defaultTags: Record<TypographyVariant, React.ElementType> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  subtitle: 'p',
  body: 'p',
  bodyLg: 'p',
  caption: 'span',
};

const defaultColors: Record<TypographyVariant, string> = {
  h1: 'gradient',
  h2: 'gradient',
  h3: 'white',
  subtitle: 'secondary',
  body: 'muted',
  bodyLg: 'muted',
  caption: 'muted',
};

export function Typography({ variant, color, as, className, children }: TypographyProps) {
  const Tag = as ?? defaultTags[variant];
  const resolvedColor = color ?? defaultColors[variant];

  return (
    <Tag className={clsx(s[variant], s[resolvedColor], className)}>
      {children}
    </Tag>
  );
}
