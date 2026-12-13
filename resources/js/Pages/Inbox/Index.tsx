import { Head, router } from '@inertiajs/react';
import { Inbox as InboxIcon, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { QuickAddTaskForm } from '@/Components/tasks/QuickAddTaskForm';
import { TaskRow } from '@/Components/tasks/TaskRow';
import { BentoCard } from '@/Components/ui/BentoCard';
import AppLayout from '@/Layouts/AppLayout';
import type { ProjectSummary, TaskItemData } from '@/types';

interface InboxPageProps {
  tasks: TaskItemData[];
  projects: ProjectSummary[];
}

interface UndoToast {
  message: string;
  action: () => void;
}

export default function InboxIndex({ tasks, projects }: InboxPageProps) {
  const [undoToast, setUndoToast] = useState<UndoToast | null>(null);

  useEffect(() => {
    if (!undoToast) {
      return;
    }
    const timer = window.setTimeout(() => setUndoToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [undoToast]);

  const handleToggle = (task: TaskItemData) => {
    const wasCompleted = task.completed_at !== null;
    router.post(
      route('tasks.toggle', task.id),
      {},
      {
        preserveScroll: true,
        onSuccess: () => {
          setUndoToast({
            message: wasCompleted
              ? `"${task.title}" dibuka kembali.`
              : `"${task.title}" selesai!`,
            action: () => {
              router.post(route('tasks.toggle', task.id), {}, { preserveScroll: true });
              setUndoToast(null);
            },
          });
        },
      },
    );
  };

  const handleDelete = (task: TaskItemData) => {
    router.delete(route('tasks.destroy', task.id), {
      preserveScroll: true,
      onSuccess: () => {
        setUndoToast({
          message: `"${task.title}" dipindahkan ke tempat sampah.`,
          action: () => {
            router.post(route('tasks.restore', task.id), {}, { preserveScroll: true });
            setUndoToast(null);
          },
        });
      },
    });
  };

  return (
    <AppLayout>
      <Head title="Inbox" />

      <div className="mx-auto max-w-4xl space-y-6">
        <header>
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-ink bg-sky">
              <InboxIcon className="h-5 w-5 text-ink" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-bold text-ink md:text-3xl">
                Inbox
              </h1>
              <p className="text-sm text-ink-muted">
                Semua tugas cepat yang belum dimasukkan ke proyek tertentu.
              </p>
            </div>
          </div>
        </header>

        <QuickAddTaskForm
          projects={projects}
          placeholder="Tampung ide atau tugas apa saja di Inbox..."
        />

        {tasks.length > 0 ? (
          <div className="space-y-2">
            {tasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <BentoCard surface="sunken" elevation="none" className="text-center">
            <InboxIcon className="mx-auto h-8 w-8 text-ink-muted" />
            <p className="mt-2 font-display text-base font-bold text-ink">
              Inbox kamu bersih
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Catat tugas baru di atas kapan pun ada hal yang terlintas.
            </p>
          </BentoCard>
        )}
      </div>

      {undoToast ? (
        <div className="fixed bottom-24 right-4 z-40 flex items-center gap-3 rounded-full border-2 border-ink bg-ink px-4 py-2.5 text-sm font-medium text-canvas shadow-hard md:bottom-6 md:right-6">
          <span>{undoToast.message}</span>
          <button
            type="button"
            onClick={undoToast.action}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-butter px-2.5 py-0.5 text-xs font-bold text-ink hover:opacity-90"
          >
            <RotateCcw className="h-3 w-3" />
            Undo
          </button>
        </div>
      ) : null}
    </AppLayout>
  );
}
