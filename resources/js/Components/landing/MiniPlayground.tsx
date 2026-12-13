import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core';
import { ArrowRight, GripVertical, Plus, RotateCcw } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { z } from 'zod';
import { PillButton } from '@/Components/ui/PillButton';
import { cn } from '@/lib/cn';
import { PRIORITIES, priorityStyle, type Priority } from '@/lib/tokens';

const PLAYGROUND_COLUMNS = [
  { id: 'todo', title: 'To Do', badgeBg: 'bg-canvas-sunken' },
  { id: 'in_progress', title: 'In Progress', badgeBg: 'bg-brand-soft' },
  { id: 'done', title: 'Done', badgeBg: 'bg-sage' },
] as const;

type PlaygroundStatus = (typeof PLAYGROUND_COLUMNS)[number]['id'];

const playgroundTaskSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  status: z.enum(['todo', 'in_progress', 'done']),
  priority: z.enum(PRIORITIES),
  tag: z.string().optional(),
});

const playgroundListSchema = z.array(playgroundTaskSchema);

type PlaygroundTask = z.infer<typeof playgroundTaskSchema>;

const STORAGE_KEY = 'taskara_playground_v1';

const DEFAULT_TASKS: PlaygroundTask[] = [
  {
    id: 'pg-1',
    title: 'Review materi presentasi besok pagi',
    status: 'todo',
    priority: 'high',
    tag: '#kerja',
  },
  {
    id: 'pg-2',
    title: 'Beli kopi & susu oat',
    status: 'todo',
    priority: 'low',
    tag: '#pribadi',
  },
  {
    id: 'pg-3',
    title: 'Rapikan catatan riset UI Taskara',
    status: 'in_progress',
    priority: 'medium',
    tag: '#desain',
  },
  {
    id: 'pg-4',
    title: 'Kirim invoice klien bulan ini',
    status: 'done',
    priority: 'urgent',
    tag: '#keuangan',
  },
];

function loadInitialTasks(): PlaygroundTask[] {
  if (typeof window === 'undefined') {
    return DEFAULT_TASKS;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_TASKS;
    }
    const parsed = playgroundListSchema.safeParse(JSON.parse(raw));
    return parsed.success && parsed.data.length > 0 ? parsed.data : DEFAULT_TASKS;
  } catch {
    return DEFAULT_TASKS;
  }
}

interface DraggableTaskCardProps {
  task: PlaygroundTask;
  onAdvance: (id: string) => void;
  isOverlay?: boolean;
}

function DraggableTaskCard({ task, onAdvance, isOverlay = false }: DraggableTaskCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
  });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  const priority = priorityStyle[task.priority];

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'group rounded-task border-[1.5px] border-line bg-surface p-3.5 transition-shadow',
        isDragging && 'opacity-40',
        isOverlay && 'border-2 border-ink shadow-hard rotate-1',
        task.status === 'done' && 'opacity-75',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          {...listeners}
          {...attributes}
          aria-label={`Seret tugas ${task.title}`}
          className="mt-0.5 cursor-grab touch-none rounded p-0.5 text-ink-muted hover:bg-canvas-sunken hover:text-ink active:cursor-grabbing"
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <p
          className={cn(
            'flex-1 text-sm font-semibold text-ink',
            task.status === 'done' && 'line-through text-ink-muted',
          )}
        >
          {task.title}
        </p>

        <button
          type="button"
          onClick={() => onAdvance(task.id)}
          title="Pindah ke kolom berikutnya"
          aria-label={`Pindah ${task.title} ke kolom berikutnya`}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-canvas-sunken text-ink-soft transition-colors hover:border-ink hover:bg-brand-soft hover:text-ink"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 pl-6">
        <span
          className={cn(
            'inline-flex items-center rounded-full border border-ink/20 px-2 py-0.5 text-[11px] font-semibold text-ink',
            priority.bg,
          )}
        >
          {priority.label}
        </span>
        {task.tag ? (
          <span className="rounded-full bg-canvas-sunken px-2 py-0.5 text-[11px] font-medium text-ink-muted">
            {task.tag}
          </span>
        ) : null}
      </div>
    </div>
  );
}

interface DroppableColumnProps {
  id: PlaygroundStatus;
  title: string;
  badgeBg: string;
  tasks: PlaygroundTask[];
  onAdvance: (id: string) => void;
}

function DroppableColumn({ id, title, badgeBg, tasks, onAdvance }: DroppableColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'flex min-h-[240px] flex-col rounded-2xl border-2 p-3 transition-colors',
        isOver
          ? 'border-ink bg-brand-tint'
          : 'border-line bg-canvas-sunken/80',
      )}
    >
      <div className="mb-3 flex items-center justify-between px-1">
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-ink px-3 py-0.5 text-xs font-bold text-ink',
            badgeBg,
          )}
        >
          {title}
        </span>
        <span className="text-xs font-semibold tabular-nums text-ink-muted">
          {tasks.length}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2.5">
        {tasks.map((task) => (
          <DraggableTaskCard key={task.id} task={task} onAdvance={onAdvance} />
        ))}
        {tasks.length === 0 ? (
          <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-line p-4 text-center text-xs text-ink-muted">
            Seret kartu ke sini
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function MiniPlayground() {
  const [tasks, setTasks] = useState<PlaygroundTask[]>(loadInitialTasks);
  const [newTitle, setNewTitle] = useState('');
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // Ignore storage quota errors in private mode
    }
  }, [tasks]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 6 } }),
    useSensor(KeyboardSensor),
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null);
    const { active, over } = event;
    if (!over) {
      return;
    }

    const targetStatus = String(over.id) as PlaygroundStatus;
    if (!['todo', 'in_progress', 'done'].includes(targetStatus)) {
      return;
    }

    setTasks((prev) =>
      prev.map((task) =>
        task.id === String(active.id) ? { ...task, status: targetStatus } : task,
      ),
    );
  };

  const handleAdvance = (id: string) => {
    const order: PlaygroundStatus[] = ['todo', 'in_progress', 'done'];
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) {
          return task;
        }
        const nextIndex = (order.indexOf(task.status) + 1) % order.length;
        return { ...task, status: order[nextIndex] ?? 'todo' };
      }),
    );
  };

  const handleAddTask = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) {
      return;
    }

    const priorities: Priority[] = ['low', 'medium', 'high'];
    const randomPriority = priorities[tasks.length % priorities.length] ?? 'medium';

    setTasks((prev) => [
      {
        id: `pg-${Date.now()}`,
        title: trimmed,
        status: 'todo',
        priority: randomPriority,
        tag: '#coba',
      },
      ...prev,
    ]);
    setNewTitle('');
  };

  const handleReset = () => {
    setTasks(DEFAULT_TASKS);
  };

  const activeTask = activeId ? tasks.find((t) => t.id === activeId) : undefined;

  return (
    <div className="rounded-card border-2 border-ink bg-surface p-4 shadow-hard-lg md:p-6">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-block rounded-full border border-ink bg-butter px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ink">
            Mini-Playground
          </span>
          <h3 className="mt-1.5 font-display text-lg font-bold text-ink">
            Coba geser kartu tugasmu langsung di sini
          </h3>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-full border border-line bg-canvas-sunken px-3 py-1.5 text-xs font-semibold text-ink-soft hover:border-ink hover:text-ink"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset contoh
        </button>
      </div>

      <form onSubmit={handleAddTask} className="mb-4 flex gap-2">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Ketik tugas baru untuk dicoba..."
          aria-label="Tambah tugas di playground"
          className="flex-1 rounded-[14px] border-2 border-line bg-canvas px-4 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
        />
        <PillButton type="submit" size="sm" className="shrink-0">
          <Plus className="h-4 w-4" />
          Tambah
        </PillButton>
      </form>

      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="grid gap-3 md:grid-cols-3">
          {PLAYGROUND_COLUMNS.map((col) => (
            <DroppableColumn
              key={col.id}
              id={col.id}
              title={col.title}
              badgeBg={col.badgeBg}
              tasks={tasks.filter((t) => t.status === col.id)}
              onAdvance={handleAdvance}
            />
          ))}
        </div>

        <DragOverlay>
          {activeTask ? (
            <DraggableTaskCard task={activeTask} onAdvance={() => {}} isOverlay />
          ) : null}
        </DragOverlay>
      </DndContext>

      <p className="mt-3 text-xs text-ink-muted">
        Tersimpan otomatis di browsermu (localStorage) tanpa perlu login.
      </p>
    </div>
  );
}
