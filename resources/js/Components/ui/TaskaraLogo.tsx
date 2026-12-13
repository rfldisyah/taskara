import { cn } from '@/lib/cn';

interface TaskaraLogoProps {
  className?: string;
  compact?: boolean;
}

export function TaskaraLogo({ className, compact = false }: TaskaraLogoProps) {
  return (
    <span
      className={cn(
        'inline-flex items-baseline font-logo tracking-normal text-ink select-none',
        compact ? 'text-[14px]' : 'text-[28px]',
        className,
      )}
    >
      <span className="font-medium">Task</span>
      <span className="relative font-bold">
        <span
          aria-hidden="true"
          className={cn(
            'absolute inset-x-0 bottom-0.5 -z-0 rounded-full bg-brand',
            compact ? 'h-1.5' : 'h-2.5',
          )}
        />
        <span className="relative z-10">ara</span>
      </span>
      <span
        aria-hidden="true"
        className={cn(
          'ml-0.5 inline-block rounded-full border border-ink bg-butter',
          compact ? 'h-1.5 w-1.5' : 'h-2 w-2',
        )}
      />
    </span>
  );
}
