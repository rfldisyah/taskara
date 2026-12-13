interface ProgressRingProps {
  completed: number;
  total: number;
}

export function ProgressRing({ completed, total }: ProgressRingProps) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex items-center gap-3 rounded-2xl border-2 border-ink bg-surface px-4 py-2.5 shadow-hard-sm">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="var(--line)"
            strokeWidth="6"
          />
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="var(--brand-strong)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-300"
          />
        </svg>
        <span className="absolute font-display text-xs font-extrabold tabular-nums text-ink">
          {percentage}%
        </span>
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          Progres
        </p>
        <p className="font-display text-base font-bold tabular-nums text-ink">
          {completed}/{total} selesai
        </p>
      </div>
    </div>
  );
}
