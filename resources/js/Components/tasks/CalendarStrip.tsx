import { router } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';

interface CalendarStripProps {
  selectedDate: string;
  todayDate: string;
  weekStartDate: string;
  weekTaskDates: string[];
}

const DAY_NAMES = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'] as const;

function addDays(dateStr: string, days: number): string {
  const [year = 2026, month = 1, day = 1] = dateStr.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return date.toISOString().slice(0, 10);
}

function getDayInfo(dateStr: string): { dayName: string; dayNumber: number } {
  const [year = 2026, month = 1, day = 1] = dateStr.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return {
    dayName: DAY_NAMES[date.getUTCDay()] ?? 'Sen',
    dayNumber: date.getUTCDate(),
  };
}

export function CalendarStrip({
  selectedDate,
  todayDate,
  weekStartDate,
  weekTaskDates,
}: CalendarStripProps) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStartDate, i));

  const navigateToDate = (date: string) => {
    router.get(route('today.index'), { date }, { preserveState: true, preserveScroll: true });
  };

  return (
    <div className="rounded-card border-2 border-ink bg-surface p-3 shadow-hard-sm sm:p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => navigateToDate(addDays(selectedDate, -7))}
            aria-label="Minggu sebelumnya"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-line bg-canvas-sunken text-ink-soft hover:border-ink hover:text-ink"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => navigateToDate(addDays(selectedDate, 7))}
            aria-label="Minggu berikutnya"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-line bg-canvas-sunken text-ink-soft hover:border-ink hover:text-ink"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {selectedDate !== todayDate ? (
          <button
            type="button"
            onClick={() => navigateToDate(todayDate)}
            className="cursor-pointer rounded-full border border-ink bg-butter px-3 py-1 text-xs font-bold text-ink hover:opacity-90"
          >
            Kembali ke Hari Ini
          </button>
        ) : (
          <span className="text-xs font-semibold text-ink-muted">Minggu ini</span>
        )}
      </div>

      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {days.map((dateStr) => {
          const { dayName, dayNumber } = getDayInfo(dateStr);
          const isSelected = dateStr === selectedDate;
          const isToday = dateStr === todayDate;
          const hasTasks = weekTaskDates.includes(dateStr);

          return (
            <button
              key={dateStr}
              type="button"
              onClick={() => navigateToDate(dateStr)}
              className={cn(
                'flex cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 py-2.5 transition-all',
                isSelected
                  ? 'border-ink bg-brand text-ink shadow-hard-sm'
                  : isToday
                    ? 'border-ink bg-brand-tint text-ink'
                    : 'border-transparent bg-canvas-sunken/70 text-ink-soft hover:border-line hover:bg-canvas-sunken',
              )}
            >
              <span className="text-[11px] font-semibold uppercase tracking-wide">
                {dayName}
              </span>
              <span className="font-display text-base font-extrabold tabular-nums">
                {dayNumber}
              </span>
              <span
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  hasTasks ? 'bg-ink' : 'bg-transparent',
                )}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
