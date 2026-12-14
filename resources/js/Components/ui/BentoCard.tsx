import { cva, type VariantProps } from 'class-variance-authority';
import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

const bentoCardVariants = cva('rounded-card transition-all duration-200', {
  variants: {
    surface: {
      default: 'bg-surface border border-line',
      subtle: 'bg-surface border border-line/80',
      sunken: 'bg-canvas-sunken border border-line/80',
      brand: 'bg-brand-soft border border-brand-strong/20',
      cobalt: 'bg-cobalt text-white border border-cobalt',
      lime: 'bg-lime text-[#18181B] border border-lime-edge/40',
      butter: 'bg-butter text-[#18181B] border border-butter-edge/40',
      sage: 'bg-sage text-[#18181B] border border-sage-edge/30',
      peach: 'bg-peach text-[#18181B] border border-peach-edge/30',
      blush: 'bg-blush text-[#18181B] border border-blush-edge/30',
      sky: 'bg-sky text-[#18181B] border border-sky-edge/30',
    },
    elevation: {
      none: '',
      soft: 'shadow-soft',
      hard: 'shadow-hard',
      hardLg: 'shadow-hard-lg',
    },
    padding: {
      none: 'p-0',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
    },
  },
  defaultVariants: {
    surface: 'default',
    elevation: 'hard',
    padding: 'md',
  },
});

export interface BentoCardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof bentoCardVariants> {
  children: ReactNode;
}

export function BentoCard({
  className,
  surface,
  elevation,
  padding,
  children,
  ...props
}: BentoCardProps) {
  return (
    <div
      className={cn(bentoCardVariants({ surface, elevation, padding }), className)}
      {...props}
    >
      {children}
    </div>
  );
}
