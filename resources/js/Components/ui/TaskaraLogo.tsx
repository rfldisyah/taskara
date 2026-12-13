import { cn } from '@/lib/cn';

interface TaskaraLogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function TaskaraLogo({ className, showWordmark = true }: TaskaraLogoProps) {
  return (
    <div className={cn('inline-flex items-center gap-2.5', className)}>
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-ink bg-brand shadow-hard-sm">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5 text-ink"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 13l4 4L19 7" />
        </svg>
      </span>
      {showWordmark ? (
        <span className="font-display text-xl font-extrabold tracking-tight text-ink">
          Taskara
        </span>
      ) : null}
    </div>
  );
}
