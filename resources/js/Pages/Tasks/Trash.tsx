import { Head, Link, router } from '@inertiajs/react';
import { ArrowLeft, RotateCcw, Trash2 } from 'lucide-react';
import { BentoCard } from '@/Components/ui/BentoCard';
import { PillButton } from '@/Components/ui/PillButton';
import AppLayout from '@/Layouts/AppLayout';
import type { TaskItemData } from '@/types';

interface TrashedTask extends TaskItemData {
  deleted_at: string | null;
}

interface TrashPageProps {
  tasks: TrashedTask[];
}

export default function Trash({ tasks }: TrashPageProps) {
  const handleRestore = (taskId: string) => {
    router.post(route('tasks.restore', taskId), {}, { preserveScroll: true });
  };

  const handleForceDelete = (taskId: string) => {
    router.delete(route('tasks.force-destroy', taskId), { preserveScroll: true });
  };

  return (
    <AppLayout>
      <Head title="Tempat Sampah" />

      <div className="mx-auto max-w-4xl space-y-6">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-ink bg-coral">
              <Trash2 className="h-5 w-5 text-ink" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-bold text-ink md:text-3xl">
                Tempat Sampah
              </h1>
              <p className="text-sm text-ink-muted">
                Pulihkan tugas yang terhapus atau hapus secara permanen.
              </p>
            </div>
          </div>

          <Link href={route('tasks.index')}>
            <PillButton variant="secondary" size="sm">
              <ArrowLeft className="h-4 w-4" />
              Semua Tugas
            </PillButton>
          </Link>
        </header>

        {tasks.length > 0 ? (
          <div className="space-y-2.5">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex flex-col justify-between gap-3 rounded-task border-[1.5px] border-line bg-surface p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="text-sm font-semibold text-ink sm:text-base">
                    {task.title}
                  </p>
                  {task.project ? (
                    <span className="mt-1 inline-block rounded-full bg-canvas-sunken px-2 py-0.5 text-xs font-medium text-ink-muted">
                      {task.project.icon ? `${task.project.icon} ` : ''}
                      {task.project.name}
                    </span>
                  ) : null}
                </div>

                <div className="flex items-center gap-2">
                  <PillButton
                    variant="secondary"
                    size="sm"
                    onClick={() => handleRestore(task.id)}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Pulihkan
                  </PillButton>
                  <PillButton
                    variant="danger"
                    size="sm"
                    onClick={() => handleForceDelete(task.id)}
                  >
                    Hapus Permanen
                  </PillButton>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <BentoCard surface="sunken" elevation="none" className="text-center">
            <Trash2 className="mx-auto h-8 w-8 text-ink-muted" />
            <p className="mt-2 font-display text-base font-bold text-ink">
              Tempat sampah kosong
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Tidak ada tugas yang terhapus saat ini.
            </p>
          </BentoCard>
        )}
      </div>
    </AppLayout>
  );
}
