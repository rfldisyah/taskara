import { router } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';

interface CalendarStripProps {
  selectedDate: string;
  todayDate: string;
  weekStartDate: string;
  weekTaskDates: string[];
}

const DAY_NAMES = ['M', 'S', 'S', 'R', 'K', 'J', 'S'] as const;

function addDays(dateStr: string, days: number): string {
  const [year = 2026, month = 1, day = 1] = dateStr.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return date.toISOString().slice(0, 10);
}

function getDayInfo(dateStr: string): { dayName: string; dayNumber: string } {
  const [year = 2026, month = 1, day = 1] = dateStr.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return {
    dayName: DAY_NAMES[date.getUTCDay()] ?? 'S',
    dayNumber: String(date.getUTCDate()).padStart(2, '0'),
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
    <div className="rounded-card border border-line bg-surface p-4 shadow-soft">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-display text-sm font-bold text-ink">Jadwal Mingguan</span>

        <div className="flex items-center gap-1.5">
          {selectedDate !== todayDate ? (
            <button
              type="button"
              onClick={() => navigateToDate(todayDate)}
              className="mr-1 cursor-pointer rounded-full bg-butter px-3 py-1 text-xs font-bold text-[#18181B] hover:opacity-90"
            >
              Hari Ini
            </button>
          ) : null}
          <button
            type="button"
            onClick={() => navigateToDate(addDays(selectedDate, -7))}
            aria-label="Minggu sebelumnya"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-canvas-sunken text-ink-soft hover:text-ink"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => navigateToDate(addDays(selectedDate, 7))}
            aria-label="Minggu berikutnya"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-canvas-sunken text-ink-soft hover:text-ink"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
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
              className="flex cursor-pointer flex-col items-center gap-1.5 py-1"
            >
              <span
                className={cn(
                  'text-xs font-semibold',
                  isSelected ? 'text-ink' : 'text-ink-muted',
                )}
              >
                {dayName}
              </span>
              <span
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-2xl font-display text-sm font-bold tabular-nums transition-all',
                  isSelected
                    ? 'bg-[#18181B] text-white shadow-hard-sm'
                    : hasTasks
                      ? 'bg-lime text-[#18181B]'
                      : isToday
                        ? 'border border-ink bg-brand-tint text-ink'
                        : 'bg-canvas-sunken text-ink-soft hover:bg-brand-tint',
                )}
              >
                {dayNumber}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
