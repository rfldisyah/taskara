import { useForm } from '@inertiajs/react';
import { Plus, SlidersHorizontal } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PillButton } from '@/Components/ui/PillButton';
import { cn } from '@/lib/cn';
import { PRIORITIES, priorityStyle, themeStyle, type Priority } from '@/lib/tokens';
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
  const [showOptions, setShowOptions] = useState(false);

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
      className="rounded-card border border-line bg-surface p-2.5 shadow-soft transition-shadow focus-within:shadow-hard"
    >
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={data.title}
          onChange={(e) => setData('title', e.target.value)}
          placeholder={placeholder}
          aria-label="Judul tugas baru"
          className="flex-1 bg-transparent px-3 py-2 text-sm font-medium text-ink placeholder:text-ink-muted focus:outline-none"
        />

        <button
          type="button"
          onClick={() => setShowOptions((v) => !v)}
          aria-label="Opsi tugas"
          aria-expanded={showOptions}
          className={cn(
            'flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors',
            showOptions
              ? 'bg-brand-tint text-cobalt'
              : 'bg-canvas-sunken text-ink-soft hover:text-ink',
          )}
        >
          <SlidersHorizontal className="h-4 w-4" />
        </button>

        <PillButton
          type="submit"
          size="sm"
          disabled={processing || !data.title.trim()}
          className="shrink-0"
        >
          <Plus className="h-4 w-4" />
          Tambah
        </PillButton>
      </div>

      {errors.title ? (
        <p className="mt-1.5 px-3 text-xs font-medium text-[#B3261E]">{errors.title}</p>
      ) : null}

      {showOptions ? (
        <div className="mt-2.5 space-y-2.5 border-t border-line px-2 pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-ink-muted">Prioritas:</span>
            {PRIORITIES.map((p) => {
              const style = priorityStyle[p];
              const active = data.priority === p;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setData('priority', p)}
                  className={cn(
                    'cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-all',
                    active
                      ? cn(style.bg, 'text-[#18181B] ring-1 ring-[#18181B]')
                      : 'bg-canvas-sunken text-ink-soft hover:text-ink',
                  )}
                >
                  {style.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-ink-muted">Proyek:</span>
            <button
              type="button"
              onClick={() => setData('project_id', '')}
              className={cn(
                'cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-all',
                data.project_id === ''
                  ? 'bg-[#18181B] text-white'
                  : 'bg-canvas-sunken text-ink-soft hover:text-ink',
              )}
            >
              Inbox
            </button>
            {projects.map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => setData('project_id', proj.id)}
                className={cn(
                  'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all',
                  data.project_id === proj.id
                    ? 'bg-[#18181B] text-white'
                    : 'bg-canvas-sunken text-ink-soft hover:text-ink',
                )}
              >
                <span
                  className={cn(
                    'h-2 w-2 rounded-full',
                    themeStyle[proj.color_theme].dot,
                  )}
                />
                {proj.name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-ink-muted">Tenggat:</span>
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
        </div>
      ) : null}
    </form>
  );
}
