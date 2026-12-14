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

  return (
    <div
      className={cn(
        'group flex flex-col gap-2 rounded-task border-[1.5px] bg-surface p-3.5 transition-all sm:flex-row sm:items-center sm:justify-between',
        isOverdue ? 'border-coral-edge bg-coral/15' : 'border-line hover:border-ink/60',
        isCompleted && 'opacity-65',
      )}
    >
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => onToggle(task)}
          aria-label={isCompleted ? `Batalkan selesai ${task.title}` : `Selesaikan ${task.title}`}
          className={cn(
            'mt-0.5 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-ink transition-colors',
            isCompleted ? 'bg-sage text-ink' : 'bg-surface hover:bg-brand-tint',
          )}
        >
          {isCompleted ? <Check className="h-3.5 w-3.5 stroke-[3]" /> : null}
        </button>

        <div className="min-w-0 space-y-1">
          <p
            className={cn(
              'text-sm font-semibold text-ink sm:text-base',
              isCompleted && 'line-through text-ink-muted',
            )}
          >
            {task.title}
          </p>

          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={cn(
                'inline-flex items-center gap-1 rounded-full border border-ink/20 px-2 py-0.5 text-[11px] font-semibold text-ink',
                priority.bg,
              )}
            >
              <PriorityIcon priority={task.priority} />
              {priority.label}
            </span>

            {task.due_has_time && task.due_time ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas-sunken px-2 py-0.5 text-[11px] font-semibold tabular-nums text-ink-soft">
                <Clock className="h-3 w-3" />
                {task.due_time}
              </span>
            ) : null}

            {isOverdue && task.due_date ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-coral px-2 py-0.5 text-[11px] font-bold text-[#B3261E]">
                <CalendarClock className="h-3 w-3" />
                {task.due_date}
              </span>
            ) : null}

            {task.project && projectTheme ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-canvas-sunken px-2 py-0.5 text-[11px] font-medium text-ink-soft">
                <span className={cn('h-2 w-2 rounded-full border border-ink', projectTheme.dot)} />
                {task.project.icon ? `${task.project.icon} ` : ''}
                {task.project.name}
              </span>
            ) : null}

            {task.labels?.map((label) => (
              <span
                key={label.id}
                className="inline-flex items-center rounded-full bg-sky/50 px-2 py-0.5 text-[11px] font-medium text-ink"
              >
                @{label.name}
              </span>
            ))}

            {task.subtasks && task.subtasks.length > 0 ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-canvas-sunken px-2 py-0.5 text-[11px] font-semibold tabular-nums text-ink-soft">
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
              className="cursor-pointer rounded-full border border-ink bg-surface px-2.5 py-1 text-xs font-semibold text-ink hover:bg-brand-soft"
            >
              Hari ini
            </button>
            <button
              type="button"
              onClick={() => onReschedule(task, 'tomorrow')}
              className="cursor-pointer rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-semibold text-ink-soft hover:border-ink hover:text-ink"
            >
              Besok
            </button>
          </>
        ) : null}

        <button
          type="button"
          onClick={() => onDelete(task)}
          aria-label={`Hapus ${task.title}`}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink-muted opacity-70 transition-opacity hover:bg-coral/40 hover:text-ink group-hover:opacity-100"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
