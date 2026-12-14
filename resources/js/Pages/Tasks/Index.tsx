import { Head, Link, router, usePage } from '@inertiajs/react';
import { Filter, Search, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { TaskDetailDrawer } from '@/Components/projects/TaskDetailDrawer';
import { TaskRow } from '@/Components/tasks/TaskRow';
import { BentoCard } from '@/Components/ui/BentoCard';
import { PillButton } from '@/Components/ui/PillButton';
import AppLayout from '@/Layouts/AppLayout';
import type { PageProps, TaskItemData } from '@/types';

interface TasksIndexProps {
  tasks: TaskItemData[];
  filters: {
    q: string;
    priority: string;
    project_id: string;
    status: string;
  };
}

export default function TasksIndex({ tasks, filters }: TasksIndexProps) {
  const { auth } = usePage<PageProps>().props;
  const projects = auth.projects ?? [];

  const [q, setQ] = useState(filters.q);
  const [priority, setPriority] = useState(filters.priority);
  const [projectId, setProjectId] = useState(filters.project_id);
  const [status, setStatus] = useState(filters.status);
  const [selectedTask, setSelectedTask] = useState<TaskItemData | null>(null);

  const applyFilters = (next: Partial<TasksIndexProps['filters']>) => {
    const params = {
      q: next.q ?? q,
      priority: next.priority ?? priority,
      project_id: next.project_id ?? projectId,
      status: next.status ?? status,
    };

    router.get(route('tasks.index'), params, {
      preserveState: true,
      preserveScroll: true,
      replace: true,
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    applyFilters({ q });
  };

  const handleToggle = (task: TaskItemData) => {
    router.post(route('tasks.toggle', task.id), {}, { preserveScroll: true });
  };

  const handleDelete = (task: TaskItemData) => {
    router.delete(route('tasks.destroy', task.id), { preserveScroll: true });
  };

  return (
    <AppLayout>
      <Head title="Cari & Filter Tugas" />

      <div className="mx-auto max-w-4xl space-y-6">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-ink bg-brand">
              <Search className="h-5 w-5 text-ink" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-bold text-ink md:text-3xl">
                Semua Tugas
              </h1>
              <p className="text-sm text-ink-muted">
                Cari dan saring tugas berdasarkan prioritas, proyek, atau status.
              </p>
            </div>
          </div>

          <Link href={route('trash.index')}>
            <PillButton variant="secondary" size="sm">
              <Trash2 className="h-4 w-4" />
              Tempat Sampah
            </PillButton>
          </Link>
        </header>

        <BentoCard surface="default" elevation="hard" padding="sm">
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Cari judul atau deskripsi tugas..."
                aria-label="Cari tugas"
                className="flex-1 rounded-[14px] border-2 border-line bg-canvas px-4 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
              />
              <PillButton type="submit" size="sm">
                Cari
              </PillButton>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted">
                <Filter className="h-3.5 w-3.5" />
                Filter:
              </span>

              <select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  applyFilters({ status: e.target.value });
                }}
                aria-label="Filter status"
                className="rounded-full border border-line bg-canvas-sunken px-3 py-1 text-xs font-semibold text-ink focus:border-ink focus:outline-none"
              >
                <option value="pending">Belum Selesai</option>
                <option value="completed">Sudah Selesai</option>
                <option value="all">Semua Status</option>
              </select>

              <select
                value={priority}
                onChange={(e) => {
                  setPriority(e.target.value);
                  applyFilters({ priority: e.target.value });
                }}
                aria-label="Filter prioritas"
                className="rounded-full border border-line bg-canvas-sunken px-3 py-1 text-xs font-semibold text-ink focus:border-ink focus:outline-none"
              >
                <option value="">Semua Prioritas</option>
                <option value="low">Rendah</option>
                <option value="medium">Sedang</option>
                <option value="high">Tinggi</option>
                <option value="urgent">Urgent</option>
              </select>

              <select
                value={projectId}
                onChange={(e) => {
                  setProjectId(e.target.value);
                  applyFilters({ project_id: e.target.value });
                }}
                aria-label="Filter proyek"
                className="rounded-full border border-line bg-canvas-sunken px-3 py-1 text-xs font-semibold text-ink focus:border-ink focus:outline-none"
              >
                <option value="">Semua Proyek</option>
                <option value="inbox">Inbox (Tanpa Proyek)</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.icon ? `${p.icon} ` : ''}
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </form>
        </BentoCard>

        {tasks.length > 0 ? (
          <div className="space-y-2">
            {tasks.map((task) => (
              <div
                key={task.id}
                onDoubleClick={() => setSelectedTask(task)}
              >
                <TaskRow
                  task={task}
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                />
              </div>
            ))}
          </div>
        ) : (
          <BentoCard surface="sunken" elevation="none" className="text-center">
            <Search className="mx-auto h-8 w-8 text-ink-muted" />
            <p className="mt-2 font-display text-base font-bold text-ink">
              Tidak ada tugas yang cocok
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Coba ubah kata kunci atau filter di atas.
            </p>
          </BentoCard>
        )}
      </div>

      <TaskDetailDrawer
        task={selectedTask}
        onClose={() => setSelectedTask(null)}
        onDelete={handleDelete}
      />
    </AppLayout>
  );
}
