import { cn } from '@/lib/cn';

interface TaskaraLogoProps {
  className?: string;
  compact?: boolean;
  inverted?: boolean;
}

export function TaskaraLogo({
  className,
  compact = false,
  inverted = false,
}: TaskaraLogoProps) {
  const strokeColor = inverted ? '#FFFFFF' : 'currentColor';

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 font-display tracking-tight select-none',
        inverted ? 'text-white' : 'text-ink',
        compact ? 'text-[14px]' : 'text-[26px]',
        className,
      )}
    >
      {/* Simple 6-petal asterisk mark inspired by linken */}
      <svg
        viewBox="0 0 32 32"
        className={cn('shrink-0', compact ? 'h-5 w-5' : 'h-7 w-7')}
        fill="none"
        aria-hidden="true"
      >
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <ellipse
            key={angle}
            cx="16"
            cy="7.5"
            rx="2.3"
            ry="5.5"
            fill={strokeColor}
            transform={`rotate(${angle} 16 16)`}
          />
        ))}
      </svg>

      {!compact ? (
        <span className="font-bold lowercase leading-none">taskara</span>
      ) : null}
    </span>
  );
}
