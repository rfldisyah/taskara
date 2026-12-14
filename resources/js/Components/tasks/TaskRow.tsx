import {
  AlertTriangle,
  CalendarClock,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Clock,
  Minus,
  Trash2,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { priorityStyle, themeStyle } from '@/lib/tokens';
import type { TaskItemData } from '@/types';

interface TaskRowProps {
  task: TaskItemData;
  isOverdue?: boolean;
  onToggle: (task: TaskItemData) => void;
  onDelete: (task: TaskItemData) => void;
  onReschedule?: (task: TaskItemData, target: 'today' | 'tomorrow') => void;
}

function PriorityIcon({ priority }: { priority: TaskItemData['priority'] }) {
  switch (priority) {
    case 'low':
      return <ChevronDown className="h-3 w-3" />;
    case 'high':
      return <ChevronUp className="h-3 w-3" />;
    case 'urgent':
      return <AlertTriangle className="h-3 w-3" />;
    default:
      return <Minus className="h-3 w-3" />;
  }
}

export function TaskRow({
  task,
  isOverdue = false,
  onToggle,
  onDelete,
  onReschedule,
}: TaskRowProps) {
  const isCompleted = task.completed_at !== null;
  const priority = priorityStyle[task.priority];
  const projectTheme = task.project ? themeStyle[task.project.color_theme] : null;

  const cardSurface = isCompleted
    ? 'bg-sage/60 border-sage-edge/30 text-[#18181B]'
    : isOverdue
      ? 'bg-coral/25 border-coral-edge/40'
      : task.priority === 'high'
        ? 'bg-lime/80 border-lime-edge/30 text-[#18181B]'
        : task.priority === 'urgent'
          ? 'bg-blush/75 border-blush-edge/30 text-[#18181B]'
          : 'bg-surface border-line shadow-soft';

  return (
    <div
      className={cn(
        'group flex flex-col gap-2 rounded-2xl border px-4 py-3 transition-all sm:flex-row sm:items-center sm:justify-between',
        cardSurface,
        isCompleted && 'opacity-75',
      )}
    >
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => onToggle(task)}
          aria-label={isCompleted ? `Batalkan selesai ${task.title}` : `Selesaikan ${task.title}`}
          className={cn(
            'mt-0.5 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-[#18181B] transition-colors',
            isCompleted ? 'bg-[#18181B] text-white' : 'bg-white/90 hover:bg-white',
          )}
        >
          {isCompleted ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : null}
        </button>

        <div className="min-w-0 space-y-1">
          <p
            className={cn(
              'text-sm font-semibold sm:text-base',
              isCompleted && 'line-through opacity-70',
            )}
          >
            {task.title}
          </p>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#18181B]">
              <PriorityIcon priority={task.priority} />
              {priority.label}
            </span>

            {task.due_has_time && task.due_time ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#18181B]">
                <Clock className="h-3 w-3" />
                {task.due_time}
              </span>
            ) : null}

            {isOverdue && task.due_date ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-coral px-2.5 py-0.5 text-[11px] font-bold text-[#B3261E]">
                <CalendarClock className="h-3 w-3" />
                {task.due_date}
              </span>
            ) : null}

            {task.project && projectTheme ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#18181B]">
                <span className={cn('h-2 w-2 rounded-full border border-[#18181B]/40', projectTheme.dot)} />
                {task.project.name}
              </span>
            ) : null}

            {task.labels?.map((label) => (
              <span
                key={label.id}
                className="inline-flex items-center rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-medium text-[#18181B]"
              >
                @{label.name}
              </span>
            ))}

            {task.subtasks && task.subtasks.length > 0 ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#18181B]">
                <CheckSquare className="h-3 w-3" />
                {task.subtasks.filter((s) => s.is_done).length}/{task.subtasks.length}
              </span>
            ) : null}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-1.5 pl-9 sm:pl-0">
        {isOverdue && onReschedule ? (
          <>
            <button
              type="button"
              onClick={() => onReschedule(task, 'today')}
              className="cursor-pointer rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#18181B] shadow-soft hover:bg-lime"
            >
              Hari ini
            </button>
            <button
              type="button"
              onClick={() => onReschedule(task, 'tomorrow')}
              className="cursor-pointer rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-[#18181B] hover:bg-white"
            >
              Besok
            </button>
          </>
        ) : null}

        <button
          type="button"
          onClick={() => onDelete(task)}
          aria-label={`Hapus ${task.title}`}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#18181B]/60 transition-opacity hover:bg-white/70 hover:text-[#18181B] group-hover:opacity-100"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
