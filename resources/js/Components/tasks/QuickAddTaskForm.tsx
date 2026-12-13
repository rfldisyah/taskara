import { useForm } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import type { FormEvent } from 'react';
import { PillButton } from '@/Components/ui/PillButton';
import type { Priority } from '@/lib/tokens';
import type { ProjectSummary } from '@/types';

interface QuickAddTaskFormProps {
  defaultDate?: string | null;
  projects: ProjectSummary[];
  placeholder?: string;
}

export function QuickAddTaskForm({
  defaultDate = null,
  projects,
  placeholder = 'Tambah tugas baru...',
}: QuickAddTaskFormProps) {
  const { data, setData, post, processing, reset, errors } = useForm<{
    title: string;
    priority: Priority;
    project_id: string;
    due_date: string;
    due_time: string;
  }>({
    title: '',
    priority: 'medium',
    project_id: '',
    due_date: defaultDate ?? '',
    due_time: '',
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!data.title.trim()) {
      return;
    }

    post(route('tasks.store'), {
      preserveScroll: true,
      onSuccess: () => {
        reset('title', 'due_time');
      },
    });
  };

  return (
    <form
      onSubmit={submit}
      className="rounded-card border-2 border-ink bg-surface p-3.5 shadow-hard-sm sm:p-4"
    >
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={data.title}
          onChange={(e) => setData('title', e.target.value)}
          placeholder={placeholder}
          aria-label="Judul tugas baru"
          className="flex-1 rounded-[14px] border-2 border-line bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
        />
        <PillButton type="submit" disabled={processing || !data.title.trim()} className="shrink-0">
          <Plus className="h-4 w-4" />
          Tambah
        </PillButton>
      </div>

      {errors.title ? (
        <p className="mt-1.5 text-xs font-medium text-[#B3261E]">{errors.title}</p>
      ) : null}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <select
          value={data.priority}
          onChange={(e) => setData('priority', e.target.value as Priority)}
          aria-label="Prioritas"
          className="rounded-full border border-line bg-canvas-sunken px-3 py-1 text-xs font-semibold text-ink focus:border-ink focus:outline-none"
        >
          <option value="low">Prioritas: Rendah</option>
          <option value="medium">Prioritas: Sedang</option>
          <option value="high">Prioritas: Tinggi</option>
          <option value="urgent">Prioritas: Urgent</option>
        </select>

        <select
          value={data.project_id}
          onChange={(e) => setData('project_id', e.target.value)}
          aria-label="Proyek"
          className="rounded-full border border-line bg-canvas-sunken px-3 py-1 text-xs font-semibold text-ink focus:border-ink focus:outline-none"
        >
          <option value="">Inbox (Tanpa Proyek)</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.icon ? `${p.icon} ` : ''}
              {p.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={data.due_date}
          onChange={(e) => setData('due_date', e.target.value)}
          aria-label="Tanggal tenggat"
          className="rounded-full border border-line bg-canvas-sunken px-3 py-1 text-xs font-semibold text-ink focus:border-ink focus:outline-none"
        />

        {data.due_date ? (
          <input
            type="time"
            value={data.due_time}
            onChange={(e) => setData('due_time', e.target.value)}
            aria-label="Jam tenggat"
            className="rounded-full border border-line bg-canvas-sunken px-3 py-1 text-xs font-semibold text-ink focus:border-ink focus:outline-none"
          />
        ) : null}
      </div>
    </form>
  );
}
