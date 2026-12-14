import { router, useForm } from '@inertiajs/react';
import { Check, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { Input } from '@/Components/ui/Input';
import { PillButton } from '@/Components/ui/PillButton';
import type { Priority } from '@/lib/tokens';
import type { TaskItemData } from '@/types';

interface TaskDetailDrawerProps {
  task: TaskItemData | null;
  onClose: () => void;
  onDelete: (task: TaskItemData) => void;
}

export function TaskDetailDrawer({ task, onClose, onDelete }: TaskDetailDrawerProps) {
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');
  const { data, setData, patch, processing } = useForm<{
    title: string;
    description: string;
    priority: Priority;
    due_date: string;
    due_time: string;
  }>({
    title: task?.title ?? '',
    description: task?.description ?? '',
    priority: task?.priority ?? 'medium',
    due_date: task?.due_date ?? '',
    due_time: task?.due_time ?? '',
  });

  useEffect(() => {
    if (task) {
      setData({
        title: task.title,
        description: task.description ?? '',
        priority: task.priority,
        due_date: task.due_date ?? '',
        due_time: task.due_time ?? '',
      });
    }
  }, [task]);

  useEffect(() => {
    if (!task) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [task, onClose]);

  if (!task) {
    return null;
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    patch(route('tasks.update', task.id), {
      preserveScroll: true,
      onSuccess: () => onClose(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end md:items-stretch">
      <div
        className="fixed inset-0 bg-ink/40 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Detail tugas"
        className="relative z-10 flex max-h-[88vh] w-full flex-col overflow-y-auto rounded-t-3xl border-2 border-ink bg-surface p-6 shadow-hard-lg md:max-h-none md:w-[440px] md:rounded-l-3xl md:rounded-tr-none"
      >
        <div className="mb-5 flex items-center justify-between gap-3 border-b-2 border-line pb-4">
          <h2 className="font-display text-xl font-bold text-ink">Detail Tugas</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-transparent text-ink-muted hover:border-line hover:bg-canvas-sunken hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-4">
          <Input
            label="Judul Tugas"
            name="title"
            value={data.title}
            onChange={(e) => setData('title', e.target.value)}
            required
          />

          <div className="space-y-1.5">
            <label htmlFor="task-desc" className="block text-sm font-semibold text-ink">
              Catatan / Deskripsi
            </label>
            <textarea
              id="task-desc"
              rows={4}
              value={data.description}
              onChange={(e) => setData('description', e.target.value)}
              placeholder="Tambahkan detail, tautan, atau catatan..."
              className="w-full rounded-[14px] border-2 border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="task-priority" className="block text-sm font-semibold text-ink">
                Prioritas
              </label>
              <select
                id="task-priority"
                value={data.priority}
                onChange={(e) => setData('priority', e.target.value as Priority)}
                className="w-full rounded-[14px] border-2 border-line bg-surface px-3 py-2.5 text-sm font-medium text-ink focus:border-ink focus:outline-none"
              >
                <option value="low">Rendah</option>
                <option value="medium">Sedang</option>
                <option value="high">Tinggi</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            <Input
              label="Tanggal Tenggat"
              type="date"
              name="due_date"
              value={data.due_date}
              onChange={(e) => setData('due_date', e.target.value)}
            />
          </div>

          {data.due_date ? (
            <Input
              label="Jam Tenggat (opsional)"
              type="time"
              name="due_time"
              value={data.due_time}
              onChange={(e) => setData('due_time', e.target.value)}
            />
          ) : null}

          {/* Subtasks Checklist */}
          <div className="space-y-2 border-t border-line pt-3">
            <span className="block text-sm font-semibold text-ink">
              Subtask / Checklist ({task.subtasks?.filter((s) => s.is_done).length ?? 0}/
              {task.subtasks?.length ?? 0})
            </span>

            <div className="space-y-1.5">
              {task.subtasks?.map((sub) => (
                <div
                  key={sub.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas-sunken/70 px-3 py-2"
                >
                  <button
                    type="button"
                    onClick={() =>
                      router.post(route('subtasks.toggle', sub.id), {}, { preserveScroll: true })
                    }
                    className="flex flex-1 cursor-pointer items-center gap-2 text-left"
                  >
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border-[1.5px] border-ink ${
                        sub.is_done ? 'bg-sage' : 'bg-surface'
                      }`}
                    >
                      {sub.is_done ? <Check className="h-3 w-3 stroke-[3]" /> : null}
                    </span>
                    <span
                      className={`text-sm ${
                        sub.is_done ? 'text-ink-muted line-through' : 'text-ink'
                      }`}
                    >
                      {sub.title}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      router.delete(route('subtasks.destroy', sub.id), { preserveScroll: true })
                    }
                    aria-label={`Hapus subtask ${sub.title}`}
                    className="cursor-pointer rounded p-1 text-ink-muted hover:text-ink"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newSubtaskTitle}
                onChange={(e) => setNewSubtaskTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (!newSubtaskTitle.trim()) {
                      return;
                    }
                    router.post(
                      route('subtasks.store', task.id),
                      { title: newSubtaskTitle.trim() },
                      {
                        preserveScroll: true,
                        onSuccess: () => setNewSubtaskTitle(''),
                      },
                    );
                  }
                }}
                placeholder="Tambah langkah kecil..."
                className="flex-1 rounded-xl border border-line bg-surface px-3 py-1.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
              />
              <PillButton
                size="sm"
                variant="secondary"
                onClick={() => {
                  if (!newSubtaskTitle.trim()) {
                    return;
                  }
                  router.post(
                    route('subtasks.store', task.id),
                    { title: newSubtaskTitle.trim() },
                    {
                      preserveScroll: true,
                      onSuccess: () => setNewSubtaskTitle(''),
                    },
                  );
                }}
              >
                <Plus className="h-3.5 w-3.5" />
              </PillButton>
            </div>
          </div>

          <div className="mt-auto flex items-center justify-between gap-3 border-t-2 border-line pt-4">
            <PillButton
              variant="danger"
              size="sm"
              onClick={() => {
                onDelete(task);
                onClose();
              }}
            >
              <Trash2 className="h-4 w-4" />
              Hapus
            </PillButton>

            <div className="flex gap-2">
              <PillButton variant="secondary" size="sm" onClick={onClose}>
                Batal
              </PillButton>
              <PillButton type="submit" size="sm" disabled={processing}>
                {processing ? 'Menyimpan...' : 'Simpan'}
              </PillButton>
            </div>
          </div>
        </form>
      </aside>
    </div>
  );
}
