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
import { FloralDoodle, PeekBuddy } from '@/Components/illustrations/KaraBuddies';
import { PillButton } from '@/Components/ui/PillButton';
import { cn } from '@/lib/cn';
import { PRIORITIES, priorityStyle, type Priority } from '@/lib/tokens';

const PLAYGROUND_COLUMNS = [
  {
    id: 'todo',
    title: 'To Do',
    colBg: 'bg-[#FEF9C3]',
    badgeBg: 'bg-[#FACC15]',
  },
  {
    id: 'in_progress',
    title: 'In Progress',
    colBg: 'bg-[#EEF0FF]',
    badgeBg: 'bg-[#94A3FF]',
  },
  {
    id: 'done',
    title: 'Done',
    colBg: 'bg-[#ECFCCB]',
    badgeBg: 'bg-[#A3E635]',
  },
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
  index: number;
  onAdvance: (id: string) => void;
  isOverlay?: boolean;
}

function DraggableTaskCard({
  task,
  index,
  onAdvance,
  isOverlay = false,
}: DraggableTaskCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
  });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  const priority = priorityStyle[task.priority];
  const floatTilt = index % 2 === 0 ? '-rotate-1' : 'rotate-1';

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'group rounded-2xl border-2 border-[#18181B] bg-white p-3.5 text-[#18181B] shadow-hard-sm transition-all duration-150 hover:rotate-0 hover:-translate-y-0.5 hover:shadow-hard',
        !isOverlay && floatTilt,
        isDragging && 'opacity-40',
        isOverlay && 'rotate-2 shadow-hard-lg',
        task.status === 'done' && 'opacity-80',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          {...listeners}
          {...attributes}
          aria-label={`Seret tugas ${task.title}`}
          className="mt-0.5 cursor-grab touch-none rounded p-0.5 text-[#18181B]/50 hover:bg-canvas-sunken hover:text-[#18181B] active:cursor-grabbing"
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <p
          className={cn(
            'flex-1 text-sm font-semibold text-[#22252C]',
            task.status === 'done' && 'line-through text-[#22252C]/55',
          )}
        >
          {task.title}
        </p>

        <button
          type="button"
          onClick={() => onAdvance(task.id)}
          title="Pindah ke kolom berikutnya"
          aria-label={`Pindah ${task.title} ke kolom berikutnya`}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#18181B] bg-canvas-sunken text-[#18181B] transition-colors hover:bg-lime"
        >
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 pl-6">
        <span
          className={cn(
            'inline-flex items-center rounded-full border border-[#18181B] px-2.5 py-0.5 text-[11px] font-bold text-[#18181B]',
            priority.bg,
          )}
        >
          {priority.label}
        </span>
        {task.tag ? (
          <span className="rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-[11px] font-semibold text-[#334155]">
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
  colBg: string;
  badgeBg: string;
  tasks: PlaygroundTask[];
  onAdvance: (id: string) => void;
  showPeek?: boolean;
}

function DroppableColumn({
  id,
  title,
  colBg,
  badgeBg,
  tasks,
  onAdvance,
  showPeek = false,
}: DroppableColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'relative flex min-h-[250px] flex-col rounded-3xl border-2 border-[#18181B] p-3.5 shadow-hard-sm transition-all',
        colBg,
        isOver && 'ring-4 ring-lime',
      )}
    >
      {showPeek ? (
        <PeekBuddy className="pointer-events-none absolute -top-9 right-4 h-10 w-12" />
      ) : null}

      <div className="mb-3 flex items-center justify-between px-1">
        <span
          className={cn(
            'inline-flex items-center rounded-full border-2 border-[#18181B] px-3 py-0.5 font-display text-xs font-extrabold text-[#18181B]',
            badgeBg,
          )}
        >
          {title}
        </span>
        <span className="flex h-6 min-w-6 items-center justify-center rounded-full border border-[#18181B] bg-white px-1.5 text-xs font-extrabold tabular-nums text-[#18181B]">
          {tasks.length}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3">
        {tasks.map((task, idx) => (
          <DraggableTaskCard
            key={task.id}
            task={task}
            index={idx}
            onAdvance={onAdvance}
          />
        ))}
        {tasks.length === 0 ? (
          <div className="flex flex-1 items-center justify-center rounded-2xl border-2 border-dashed border-[#18181B]/25 bg-white/50 p-4 text-center text-xs font-semibold text-[#18181B]/60">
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
    <div className="relative overflow-hidden rounded-[32px] border-2 border-[#18181B] bg-cobalt p-5 text-white shadow-hard-lg md:p-7">
      <FloralDoodle
        className="pointer-events-none absolute -right-8 -top-8 opacity-40"
        color="#C5F16D"
      />

      <div className="relative z-10">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-block rounded-full border border-[#18181B] bg-butter px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#18181B]">
              Mini-Playground
            </span>
            <h3 className="mt-2 font-display text-xl font-extrabold text-white">
              Coba geser kartu tugasmu langsung di sini
            </h3>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-full border-2 border-[#18181B] bg-white px-3.5 py-1.5 text-xs font-bold text-[#18181B] shadow-hard-sm transition-transform hover:-translate-y-0.5"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset contoh
          </button>
        </div>

        <form onSubmit={handleAddTask} className="mb-6 flex gap-2.5">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Ketik tugas baru untuk dicoba..."
            aria-label="Tambah tugas di playground"
            className="flex-1 rounded-full border-2 border-[#18181B] bg-white px-5 py-2.5 text-sm font-medium text-[#18181B] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-lime"
          />
          <PillButton type="submit" variant="lime" size="md" className="shrink-0">
            <Plus className="h-4 w-4" />
            Tambah
          </PillButton>
        </form>

        <DndContext
          sensors={sensors}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="grid gap-4 pt-2 md:grid-cols-3">
            {PLAYGROUND_COLUMNS.map((col, idx) => (
              <DroppableColumn
                key={col.id}
                id={col.id}
                title={col.title}
                colBg={col.colBg}
                badgeBg={col.badgeBg}
                tasks={tasks.filter((t) => t.status === col.id)}
                onAdvance={handleAdvance}
                showPeek={idx === 1}
              />
            ))}
          </div>

          <DragOverlay>
            {activeTask ? (
              <DraggableTaskCard
                task={activeTask}
                index={0}
                onAdvance={() => {}}
                isOverlay
              />
            ) : null}
          </DragOverlay>
        </DndContext>

        <p className="mt-4 text-xs font-medium text-white/80">
          Tersimpan otomatis di browsermu (localStorage) tanpa perlu login.
        </p>
      </div>
    </div>
  );
}
