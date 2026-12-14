import { cva, type VariantProps } from 'class-variance-authority';
import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

const bentoCardVariants = cva('rounded-card transition-all duration-150', {
  variants: {
    surface: {
      default: 'bg-surface border-2 border-[#18181B]',
      subtle: 'bg-surface border border-line',
      sunken: 'bg-canvas-sunken border border-line',
      brand: 'bg-brand-soft border-2 border-[#18181B]',
      cobalt: 'bg-cobalt text-white border-2 border-[#18181B]',
      lime: 'bg-lime text-[#18181B] border-2 border-[#18181B]',
      butter: 'bg-butter text-[#18181B] border-2 border-[#18181B]',
      sage: 'bg-sage text-[#18181B] border-2 border-[#18181B]',
      peach: 'bg-peach text-[#18181B] border-2 border-[#18181B]',
      blush: 'bg-blush text-[#18181B] border-2 border-[#18181B]',
      sky: 'bg-sky text-[#18181B] border-2 border-[#18181B]',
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
