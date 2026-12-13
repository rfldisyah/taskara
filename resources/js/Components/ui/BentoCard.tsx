import { cva, type VariantProps } from 'class-variance-authority';
import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

const bentoCardVariants = cva('rounded-card transition-all duration-150', {
  variants: {
    surface: {
      default: 'bg-surface border-2 border-ink',
      subtle: 'bg-surface border-[1.5px] border-line',
      sunken: 'bg-canvas-sunken border-[1.5px] border-line',
      brand: 'bg-brand-soft border-2 border-ink',
      butter: 'bg-butter border-2 border-ink',
      sage: 'bg-sage border-2 border-ink',
      peach: 'bg-peach border-2 border-ink',
      blush: 'bg-blush border-2 border-ink',
      sky: 'bg-sky border-2 border-ink',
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
