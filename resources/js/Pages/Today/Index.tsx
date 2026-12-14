import { Head, router, usePage } from '@inertiajs/react';
import { AlertCircle, CheckCircle2, Clock, RotateCcw, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CloverBuddy, PeekBuddy } from '@/Components/illustrations/KaraBuddies';
import { CalendarStrip } from '@/Components/tasks/CalendarStrip';
import { ProgressRing } from '@/Components/tasks/ProgressRing';
import { QuickAddTaskForm } from '@/Components/tasks/QuickAddTaskForm';
import { TaskRow } from '@/Components/tasks/TaskRow';
import { BentoCard } from '@/Components/ui/BentoCard';
import AppLayout from '@/Layouts/AppLayout';
import type { PageProps, ProjectSummary, TaskItemData } from '@/types';

interface TodayPageProps {
  selectedDate: string;
  todayDate: string;
  weekStartDate: string;
  weekTaskDates: string[];
  dayTasks: TaskItemData[];
  overdueTasks: TaskItemData[];
  projects: ProjectSummary[];
}

interface UndoToast {
  message: string;
  action: () => void;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 11) {
    return 'Selamat pagi';
  }
  if (hour < 15) {
    return 'Selamat siang';
  }
  if (hour < 19) {
    return 'Selamat sore';
  }
  return 'Selamat malam';
}

function addOneDay(dateStr: string): string {
  const [year = 2026, month = 1, day = 1] = dateStr.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + 1));
  return date.toISOString().slice(0, 10);
}

export default function TodayIndex({
  selectedDate,
  todayDate,
  weekStartDate,
  weekTaskDates,
  dayTasks,
  overdueTasks,
  projects,
}: TodayPageProps) {
  const { auth } = usePage<PageProps>().props;
  const [undoToast, setUndoToast] = useState<UndoToast | null>(null);

  useEffect(() => {
    if (!undoToast) {
      return;
    }
    const timer = window.setTimeout(() => setUndoToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [undoToast]);

  const completedCount = dayTasks.filter((t) => t.completed_at !== null).length;
  const pendingCount = dayTasks.length - completedCount;

  const timedTasks = dayTasks.filter((t) => t.due_has_time);
  const anytimeTasks = dayTasks.filter((t) => !t.due_has_time);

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

  const handleReschedule = (task: TaskItemData, target: 'today' | 'tomorrow') => {
    const dueDate = target === 'today' ? todayDate : addOneDay(todayDate);
    router.patch(
      route('tasks.update', task.id),
      { due_date: dueDate, due_time: task.due_time },
      { preserveScroll: true },
    );
  };

  return (
    <AppLayout>
      <Head title="Hari Ini" />

      <div className="mx-auto max-w-4xl space-y-6">
        {/* Vibrant Lime Hero Banner (Image 1 inspired) + Progress */}
        <div className="grid gap-4 md:grid-cols-12">
          <BentoCard
            surface="lime"
            elevation="hard"
            padding="md"
            className="flex items-center justify-between gap-4 md:col-span-8"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#18181B]/70">
                {selectedDate === todayDate ? 'Hari Ini' : selectedDate}
              </p>
              <h1 className="mt-1 font-display text-2xl font-extrabold text-[#18181B] md:text-3xl">
                {getGreeting()}, {auth.user.name}!
              </h1>
              <p className="mt-1 text-sm font-medium text-[#18181B]/80">
                {selectedDate === todayDate
                  ? pendingCount > 0
                    ? `Tetap fokus — ada ${pendingCount} tugas yang menunggu hari ini.`
                    : 'Semua tugas hari ini sudah beres! Kerja bagus.'
                  : `Menampilkan jadwal untuk ${selectedDate}.`}
              </p>
            </div>
            {auth.user.kara_enabled ? (
              <CloverBuddy className="hidden h-24 w-24 shrink-0 sm:block" />
            ) : null}
          </BentoCard>

          <div className="flex items-center justify-center md:col-span-4">
            <ProgressRing completed={completedCount} total={dayTasks.length} />
          </div>
        </div>

        {/* Calendar Strip */}
        <CalendarStrip
          selectedDate={selectedDate}
          todayDate={todayDate}
          weekStartDate={weekStartDate}
          weekTaskDates={weekTaskDates}
        />

        {/* Quick Add */}
        <QuickAddTaskForm
          defaultDate={selectedDate}
          projects={projects}
          placeholder="Tambah tugas untuk tanggal ini..."
        />

        {/* Overdue Section */}
        {overdueTasks.length > 0 ? (
          <section aria-labelledby="overdue-heading" className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink bg-coral px-3 py-0.5 text-xs font-bold text-[#B3261E]">
                <AlertCircle className="h-3.5 w-3.5" />
                Terlambat ({overdueTasks.length})
              </span>
            </div>

            <div className="space-y-2">
              {overdueTasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  isOverdue
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                  onReschedule={handleReschedule}
                />
              ))}
            </div>
          </section>
        ) : null}

        {/* Timed Tasks */}
        {timedTasks.length > 0 ? (
          <section aria-labelledby="timeline-heading" className="space-y-3">
            <h2
              id="timeline-heading"
              className="flex items-center gap-2 font-display text-lg font-bold text-ink"
            >
              <Clock className="h-4 w-4 text-brand-strong" />
              Terjadwal
            </h2>
            <div className="space-y-2">
              {timedTasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </section>
        ) : null}

        {/* Anytime Tasks */}
        <section aria-labelledby="anytime-heading" className="relative space-y-3">
          <div className="flex items-end justify-between">
            <h2
              id="anytime-heading"
              className="flex items-center gap-2 font-display text-lg font-bold text-ink"
            >
              <Sun className="h-4 w-4 text-butter-edge" />
              Kapan saja
            </h2>
            {auth.user.kara_enabled ? <PeekBuddy className="-mb-3 mr-2" /> : null}
          </div>

          {anytimeTasks.length > 0 ? (
            <div className="space-y-2">
              {anytimeTasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          ) : dayTasks.length === 0 ? (
            <BentoCard surface="sunken" elevation="none" className="text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-sage-edge" />
              <p className="mt-2 font-display text-base font-bold text-ink">
                Belum ada tugas untuk tanggal ini
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                Tambahkan satu tugas di kolom di atas untuk mulai menata harimu.
              </p>
            </BentoCard>
          ) : null}
        </section>
      </div>

      {/* Undo Toast */}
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
