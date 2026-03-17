import type { LucideIcon } from 'lucide-react';

export type FeatureVariant = 'red' | 'orange';

export interface Feature {
  icon: LucideIcon | null;
  title: string;
  description: string;
  variant: FeatureVariant;
}
