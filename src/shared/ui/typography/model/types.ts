export type TypographyVariant = 'h1' | 'h2' | 'h3' | 'subtitle' | 'body' | 'bodyLg' | 'caption';

export type TypographyColor = 'white' | 'secondary' | 'muted' | 'dimmed' | 'gradient' | 'gradientAccent';

export interface TypographyProps {
  variant: TypographyVariant;
  color?: TypographyColor;
  as?: React.ElementType;
  className?: string;
  children: React.ReactNode;
}
