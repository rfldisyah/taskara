import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

const pillButtonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-strong focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none',
  {
    variants: {
      variant: {
        primary:
          'bg-cobalt text-white border border-cobalt shadow-hard-sm hover:opacity-95 hover:-translate-y-0.5 active:translate-y-0',
        lime:
          'bg-lime text-[#18181B] border border-lime-edge/50 shadow-hard-sm hover:brightness-95 hover:-translate-y-0.5 active:translate-y-0',
        secondary:
          'bg-surface text-ink border border-line shadow-soft hover:border-ink/40 hover:-translate-y-0.5 active:translate-y-0',
        dark:
          'bg-[#18181B] text-white border border-[#18181B] shadow-hard-sm hover:opacity-90 hover:-translate-y-0.5 active:translate-y-0',
        danger:
          'bg-coral text-[#18181B] border border-coral-edge/50 shadow-hard-sm hover:-translate-y-0.5 active:translate-y-0',
        ghost:
          'bg-transparent text-ink-soft border border-transparent hover:bg-canvas-sunken hover:text-ink',
      },
      size: {
        sm: 'h-9 px-4 text-xs',
        md: 'h-11 px-6 text-sm',
        lg: 'h-12 px-7 text-base',
        icon: 'h-11 w-11 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface PillButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof pillButtonVariants> {
  children: ReactNode;
}

export function PillButton({
  className,
  variant,
  size,
  type = 'button',
  children,
  ...props
}: PillButtonProps) {
  return (
    <button
      type={type}
      className={cn(pillButtonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </button>
  );
}
