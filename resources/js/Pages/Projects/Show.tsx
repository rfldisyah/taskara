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
import { Head, Link, router, useForm } from '@inertiajs/react';
import {
  Archive,
  ArrowLeft,
  Check,
  Columns3,
  GripVertical,
  List,
  Plus,
  Settings,
  Trash2,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { TaskDetailDrawer } from '@/Components/projects/TaskDetailDrawer';
import { ProgressRing } from '@/Components/tasks/ProgressRing';
import { TaskRow } from '@/Components/tasks/TaskRow';
import { BentoCard } from '@/Components/ui/BentoCard';
import { Input } from '@/Components/ui/Input';
import { Modal } from '@/Components/ui/Modal';
import { PillButton } from '@/Components/ui/PillButton';
import AppLayout from '@/Layouts/AppLayout';
import { cn } from '@/lib/cn';
import { priorityStyle, themeStyle, type ProjectTheme } from '@/lib/tokens';
import type { ColumnData, ProjectDetail, TaskItemData } from '@/types';

interface ProjectShowProps {
  project: ProjectDetail;
  columns: ColumnData[];
  tasks: TaskItemData[];
}

interface KanbanCardProps {
  task: TaskItemData;
  onOpen: (task: TaskItemData) => void;
  onToggle: (task: TaskItemData) => void;
  isOverlay?: boolean;
}

function KanbanCard({ task, onOpen, onToggle, isOverlay = false }: KanbanCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
  });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  const isCompleted = task.completed_at !== null;
  const priority = priorityStyle[task.priority];

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'group rounded-task border border-line bg-surface p-3.5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-ink/30',
        isDragging && 'opacity-40',
        isOverlay && 'border-2 border-cobalt shadow-hard-lg rotate-1',
        isCompleted && 'opacity-70',
      )}
    >
      <div className="flex items-start gap-2">
        <button
          type="button"
          {...listeners}
          {...attributes}
          aria-label={`Seret ${task.title}`}
          className="mt-0.5 cursor-grab touch-none rounded p-0.5 text-ink-muted hover:bg-canvas-sunken hover:text-ink active:cursor-grabbing"
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => onToggle(task)}
          aria-label={isCompleted ? `Batalkan ${task.title}` : `Selesaikan ${task.title}`}
          className={cn(
            'mt-0.5 flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-ink',
            isCompleted ? 'bg-sage text-ink' : 'bg-surface hover:bg-brand-tint',
          )}
        >
          {isCompleted ? <Check className="h-3 w-3 stroke-[3]" /> : null}
        </button>

        <button
          type="button"
          onClick={() => onOpen(task)}
          className={cn(
            'flex-1 cursor-pointer text-left text-sm font-semibold text-ink',
            isCompleted && 'line-through text-ink-muted',
          )}
        >
          {task.title}
        </button>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 pl-12">
        <span
          className={cn(
            'inline-flex items-center rounded-full border border-ink/20 px-2 py-0.5 text-[11px] font-semibold text-ink',
            priority.bg,
          )}
        >
          {priority.label}
        </span>

        {task.due_date ? (
          <span className="rounded-full bg-canvas-sunken px-2 py-0.5 text-[11px] font-medium tabular-nums text-ink-muted">
            {task.due_date}
          </span>
        ) : null}
      </div>
    </div>
  );
}

interface KanbanColumnProps {
  column: ColumnData;
  tasks: TaskItemData[];
  projectId: string;
  onOpenTask: (task: TaskItemData) => void;
  onToggleTask: (task: TaskItemData) => void;
  onDeleteColumn: (column: ColumnData) => void;
}

function KanbanColumn({
  column,
  tasks,
  projectId,
  onOpenTask,
  onToggleTask,
  onDeleteColumn,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState('');

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      return;
    }
    router.post(
      route('tasks.store'),
      {
        title: title.trim(),
        project_id: projectId,
        column_id: column.id,
      },
      {
        preserveScroll: true,
        onSuccess: () => {
          setTitle('');
          setAdding(false);
        },
      },
    );
  };

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'flex w-72 shrink-0 flex-col rounded-card border p-3.5 transition-colors md:w-80',
        isOver ? 'border-cobalt bg-brand-tint' : 'border-line bg-canvas-sunken/90',
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'rounded-full px-3.5 py-1 font-display text-xs font-bold text-[#18181B]',
              column.is_done_column
                ? 'bg-lime'
                : column.name.toLowerCase().includes('progress')
                  ? 'bg-brand-soft'
                  : column.name.toLowerCase().includes('review')
                    ? 'bg-blush'
                    : 'bg-surface shadow-soft',
            )}
          >
            {column.name}
          </span>
          <span className="text-xs font-semibold tabular-nums text-ink-muted">
            {tasks.length}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onDeleteColumn(column)}
          title="Hapus kolom"
          aria-label={`Hapus kolom ${column.name}`}
          className="cursor-pointer rounded-full p-1 text-ink-muted hover:bg-coral/40 hover:text-ink"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2.5">
        {tasks.map((task) => (
          <KanbanCard
            key={task.id}
            task={task}
            onOpen={onOpenTask}
            onToggle={onToggleTask}
          />
        ))}
      </div>

      {adding ? (
        <form onSubmit={handleAdd} className="mt-3 space-y-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Judul tugas..."
            autoFocus
            className="w-full rounded-xl border-2 border-ink bg-surface px-3 py-2 text-sm text-ink focus:outline-none"
          />
          <div className="flex gap-2">
            <PillButton type="submit" size="sm">
              Tambah
            </PillButton>
            <PillButton
              variant="ghost"
              size="sm"
              onClick={() => {
                setAdding(false);
                setTitle('');
              }}
            >
              Batal
            </PillButton>
          </div>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="mt-3 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-line py-2 text-xs font-semibold text-ink-muted hover:border-ink hover:bg-surface hover:text-ink"
        >
          <Plus className="h-3.5 w-3.5" />
          Tambah tugas
        </button>
      )}
    </div>
  );
}

export default function ProjectShow({ project, columns, tasks }: ProjectShowProps) {
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');
  const [localTasks, setLocalTasks] = useState<TaskItemData[]>(tasks);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [selectedTask, setSelectedTask] = useState<TaskItemData | null>(null);
  const [showAddColumn, setShowAddColumn] = useState(false);
  const [showProjectSettings, setShowProjectSettings] = useState(false);

  useEffect(() => {
    setLocalTasks(tasks);
  }, [tasks]);

  const columnForm = useForm({ name: '', is_done_column: false });
  const projectForm = useForm<{
    name: string;
    description: string;
    color_theme: ProjectTheme;
  }>({
    name: project.name,
    description: project.description ?? '',
    color_theme: project.color_theme,
  });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 6 } }),
    useSensor(KeyboardSensor),
  );

  const completedCount = localTasks.filter((t) => t.completed_at !== null).length;
  const headerTheme = themeStyle[project.color_theme];

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null);
    const { active, over } = event;
    if (!over) {
      return;
    }

    const taskId = String(active.id);
    const targetColumnId = String(over.id);
    const targetColumn = columns.find((c) => c.id === targetColumnId);
    if (!targetColumn) {
      return;
    }

    const movingTask = localTasks.find((t) => t.id === taskId);
    if (!movingTask || movingTask.column_id === targetColumnId) {
      return;
    }

    setLocalTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              column_id: targetColumnId,
              completed_at: targetColumn.is_done_column
                ? t.completed_at ?? new Date().toISOString()
                : null,
            }
          : t,
      ),
    );

    router.post(
      route('tasks.move', taskId),
      { column_id: targetColumnId },
      { preserveScroll: true },
    );
  };

  const handleToggleTask = (task: TaskItemData) => {
    router.post(route('tasks.toggle', task.id), {}, { preserveScroll: true });
  };

  const handleDeleteTask = (task: TaskItemData) => {
    router.delete(route('tasks.destroy', task.id), { preserveScroll: true });
  };

  const handleAddColumn = (e: FormEvent) => {
    e.preventDefault();
    columnForm.post(route('columns.store', project.id), {
      preserveScroll: true,
      onSuccess: () => {
        setShowAddColumn(false);
        columnForm.reset();
      },
    });
  };

  const handleDeleteColumn = (column: ColumnData) => {
    router.delete(route('columns.destroy', column.id), { preserveScroll: true });
  };

  const handleSaveProject = (e: FormEvent) => {
    e.preventDefault();
    projectForm.patch(route('projects.update', project.id), {
      preserveScroll: true,
      onSuccess: () => setShowProjectSettings(false),
    });
  };

  const handleArchiveProject = () => {
    router.patch(
      route('projects.update', project.id),
      { archived: project.archived_at === null },
      { onSuccess: () => setShowProjectSettings(false) },
    );
  };

  const handleDeleteProject = () => {
    router.delete(route('projects.destroy', project.id));
  };

  const activeTask = activeId ? localTasks.find((t) => t.id === activeId) : undefined;

  return (
    <AppLayout>
      <Head title={project.name} />

      <div className="space-y-6">
        {/* Colored Project Header */}
        <BentoCard surface="default" elevation="hard" padding="none" className="overflow-hidden">
          <div className={cn('border-b-2 border-ink p-5 md:p-6', headerTheme.header)}>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div className="space-y-1.5">
                <Link
                  href={route('projects.index')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-soft hover:text-ink"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Semua Proyek
                </Link>
                <div className="flex items-center gap-3">
                  <span className={cn('h-4 w-4 rounded-full border border-[#18181B]', headerTheme.dot)} />
                  <h1 className="font-display text-2xl font-bold text-[#18181B] md:text-3xl">
                    {project.name}
                  </h1>
                </div>
                {project.description ? (
                  <p className="text-sm text-ink-soft">{project.description}</p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <ProgressRing completed={completedCount} total={localTasks.length} />

                <div className="inline-flex rounded-full border-2 border-ink bg-surface p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('kanban')}
                    className={cn(
                      'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors',
                      viewMode === 'kanban' ? 'bg-brand text-ink' : 'text-ink-muted hover:text-ink',
                    )}
                  >
                    <Columns3 className="h-3.5 w-3.5" />
                    Kanban
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className={cn(
                      'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition-colors',
                      viewMode === 'list' ? 'bg-brand text-ink' : 'text-ink-muted hover:text-ink',
                    )}
                  >
                    <List className="h-3.5 w-3.5" />
                    Daftar
                  </button>
                </div>

                <PillButton
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowProjectSettings(true)}
                >
                  <Settings className="h-4 w-4" />
                  Atur
                </PillButton>
              </div>
            </div>
          </div>
        </BentoCard>

        {/* Kanban View */}
        {viewMode === 'kanban' ? (
          <DndContext
            sensors={sensors}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            <div className="flex items-start gap-4 overflow-x-auto pb-4">
              {columns.map((column) => (
                <KanbanColumn
                  key={column.id}
                  column={column}
                  projectId={project.id}
                  tasks={localTasks.filter((t) => t.column_id === column.id)}
                  onOpenTask={setSelectedTask}
                  onToggleTask={handleToggleTask}
                  onDeleteColumn={handleDeleteColumn}
                />
              ))}

              <button
                type="button"
                onClick={() => setShowAddColumn(true)}
                className="flex h-14 w-64 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-card border-2 border-dashed border-line bg-surface/60 text-sm font-bold text-ink-muted hover:border-ink hover:text-ink"
              >
                <Plus className="h-4 w-4" />
                Tambah Kolom
              </button>
            </div>

            <DragOverlay>
              {activeTask ? (
                <KanbanCard
                  task={activeTask}
                  onOpen={() => {}}
                  onToggle={() => {}}
                  isOverlay
                />
              ) : null}
            </DragOverlay>
          </DndContext>
        ) : (
          /* List View */
          <div className="mx-auto max-w-4xl space-y-2">
            {localTasks.length > 0 ? (
              localTasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  onToggle={handleToggleTask}
                  onDelete={handleDeleteTask}
                />
              ))
            ) : (
              <BentoCard surface="sunken" elevation="none" className="text-center">
                <p className="font-display text-base font-bold text-ink">
                  Belum ada tugas di proyek ini
                </p>
              </BentoCard>
            )}
          </div>
        )}
      </div>

      {/* Slide-over Task Detail */}
      <TaskDetailDrawer
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onDelete={handleDeleteTask}
      />

      {/* Add Column Modal */}
      <Modal
        open={showAddColumn}
        onClose={() => setShowAddColumn(false)}
        title="Tambah Kolom Kanban"
      >
        <form onSubmit={handleAddColumn} className="space-y-4">
          <Input
            label="Nama Kolom"
            name="name"
            value={columnForm.data.name}
            onChange={(e) => columnForm.setData('name', e.target.value)}
            placeholder="Contoh: QA Testing"
            required
            autoFocus
            error={columnForm.errors.name}
          />
          <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-soft">
            <input
              type="checkbox"
              checked={columnForm.data.is_done_column}
              onChange={(e) => columnForm.setData('is_done_column', e.target.checked)}
              className="h-4 w-4 rounded border-2 border-ink"
            />
            Tandai tugas otomatis selesai saat masuk kolom ini
          </label>
          <div className="flex justify-end gap-2">
            <PillButton variant="secondary" onClick={() => setShowAddColumn(false)}>
              Batal
            </PillButton>
            <PillButton type="submit" disabled={columnForm.processing}>
              Tambah Kolom
            </PillButton>
          </div>
        </form>
      </Modal>

      {/* Project Settings Modal */}
      <Modal
        open={showProjectSettings}
        onClose={() => setShowProjectSettings(false)}
        title="Pengaturan Proyek"
      >
        <form onSubmit={handleSaveProject} className="space-y-4">
          <Input
            label="Nama Proyek"
            name="name"
            value={projectForm.data.name}
            onChange={(e) => projectForm.setData('name', e.target.value)}
            required
          />
          <Input
            label="Deskripsi"
            name="description"
            value={projectForm.data.description}
            onChange={(e) => projectForm.setData('description', e.target.value)}
          />
          <div className="space-y-1.5">
            <span className="block text-sm font-semibold text-ink">Warna Tema</span>
            <select
              value={projectForm.data.color_theme}
              onChange={(e) =>
                projectForm.setData('color_theme', e.target.value as ProjectTheme)
              }
              className="w-full rounded-[14px] border-2 border-line bg-surface px-3 py-2 text-sm font-medium text-ink focus:border-ink focus:outline-none"
            >
              <option value="periwinkle">Periwinkle</option>
              <option value="butter">Butter</option>
              <option value="sage">Sage</option>
              <option value="peach">Peach</option>
              <option value="sky">Sky</option>
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-line pt-4">
            <div className="flex gap-2">
              <PillButton variant="secondary" size="sm" onClick={handleArchiveProject}>
                <Archive className="h-4 w-4" />
                {project.archived_at ? 'Pulihkan' : 'Arsipkan'}
              </PillButton>
              <PillButton variant="danger" size="sm" onClick={handleDeleteProject}>
                <Trash2 className="h-4 w-4" />
                Hapus
              </PillButton>
            </div>

            <PillButton type="submit" size="sm" disabled={projectForm.processing}>
              Simpan
            </PillButton>
          </div>
        </form>
      </Modal>
    </AppLayout>
  );
}
