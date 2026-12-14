import { Head, Link, router, usePage } from '@inertiajs/react';
import {
  AlertCircle,
  CheckCircle2,
  Plus,
  RotateCcw,
  Search,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CloverBuddy,
  FloralDoodle,
  PeekBuddy,
} from '@/Components/illustrations/KaraBuddies';
import { CalendarStrip } from '@/Components/tasks/CalendarStrip';
import { QuickAddTaskForm } from '@/Components/tasks/QuickAddTaskForm';
import { QuickCaptureModal } from '@/Components/tasks/QuickCaptureModal';
import { TaskRow } from '@/Components/tasks/TaskRow';
import { BentoCard } from '@/Components/ui/BentoCard';
import { PillButton } from '@/Components/ui/PillButton';
import AppLayout from '@/Layouts/AppLayout';
import { cn } from '@/lib/cn';
import type { ProjectTheme } from '@/lib/tokens';
import type { PageProps, ProjectSummary, TaskItemData } from '@/types';

interface RecentProjectItem {
  id: string;
  name: string;
  color_theme: ProjectTheme;
  tasks_count: number;
  completed_tasks_count: number;
}

interface TodayPageProps {
  selectedDate: string;
  todayDate: string;
  weekStartDate: string;
  weekTaskDates: string[];
  dayTasks: TaskItemData[];
  overdueTasks: TaskItemData[];
  recentProjects?: RecentProjectItem[];
  projects: ProjectSummary[];
}

interface UndoToast {
  message: string;
  action: () => void;
}

function formatDateIndo(dateStr: string): string {
  const [year = 2026, month = 1, day = 1] = dateStr.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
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
  recentProjects = [],
  projects,
}: TodayPageProps) {
  const { auth } = usePage<PageProps>().props;
  const [undoToast, setUndoToast] = useState<UndoToast | null>(null);
  const [showCaptureModal, setShowCaptureModal] = useState(false);

  useEffect(() => {
    if (!undoToast) {
      return;
    }
    const timer = window.setTimeout(() => setUndoToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [undoToast]);

  const completedCount = dayTasks.filter((t) => t.completed_at !== null).length;
  const pendingCount = dayTasks.length - completedCount;

  const initials = auth.user.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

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
    <AppLayout onQuickCapture={() => setShowCaptureModal(true)}>
      <Head title="Hari Ini" />

      <div className="space-y-6">
        {/* Top Row (Image 2 style): Date left, Search + User Profile right */}
        <header className="flex items-center justify-between gap-4">
          <p className="font-display text-sm font-bold text-ink sm:text-base">
            {formatDateIndo(selectedDate)}
          </p>

          <div className="flex items-center gap-3">
            <Link
              href={route('tasks.index')}
              aria-label="Cari tugas"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink-soft shadow-soft hover:text-ink"
            >
              <Search className="h-4 w-4" />
            </Link>

            <Link
              href={route('profile.edit')}
              className="flex items-center gap-2.5 rounded-full border border-line bg-surface py-1 pl-1.5 pr-3.5 shadow-soft hover:border-ink/40"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cobalt font-display text-xs font-bold text-white">
                {initials}
              </span>
              <span className="hidden text-xs font-bold text-ink sm:inline">
                {auth.user.name}
              </span>
            </Link>
          </div>
        </header>

        {/* Wide Lime Neo Hero Banner (Image 1 & 2 fusion) */}
        <BentoCard
          surface="lime"
          elevation="hard"
          padding="lg"
          className="relative overflow-hidden"
        >
          <FloralDoodle
            className="pointer-events-none absolute -right-6 -top-6 opacity-50"
            color="#94A3FF"
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="space-y-3">
              <p className="text-sm font-medium text-[#18181B]/80">
                Selamat datang kembali, {auth.user.name}
              </p>
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#18181B] sm:text-3xl">
                Pengelola tugas harianmu
              </h1>
              <div className="pt-1">
                <PillButton
                  variant="dark"
                  size="sm"
                  onClick={() => setShowCaptureModal(true)}
                >
                  <Plus className="h-4 w-4" />
                  Tugas Baru
                </PillButton>
              </div>
            </div>

            {auth.user.kara_enabled ? (
              <CloverBuddy className="hidden h-28 w-28 shrink-0 sm:block" />
            ) : null}
          </div>
        </BentoCard>

        {/* 3 Real Metric Stats Row (Image 2 style) */}
        <div className="grid grid-cols-3 gap-4 border-b border-line pb-5">
          <div>
            <p className="text-xs font-medium text-ink-muted">Tugas hari ini</p>
            <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-ink">
              {dayTasks.length} tugas
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-ink-muted">Belum selesai</p>
            <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-ink">
              {pendingCount}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-ink-muted">Selesai</p>
            <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-ink">
              {completedCount}
            </p>
          </div>
        </div>

        {/* Bottom 2-Column Bento Grid (Image 2 layout) */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column: Recent Projects + Calendar Strip */}
          <div className="space-y-5 lg:col-span-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-ink">
                  Proyek Terbaru
                </h2>
                <Link
                  href={route('projects.index')}
                  className="text-xs font-semibold text-ink-muted hover:text-ink"
                >
                  Lihat semua
                </Link>
              </div>

              {recentProjects.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {recentProjects.map((proj, idx) => {
                    const pct =
                      proj.tasks_count > 0
                        ? Math.round((proj.completed_tasks_count / proj.tasks_count) * 100)
                        : 0;
                    const surface = idx === 0 ? 'blush' : 'butter';
                    const tilt = idx === 0 ? 'sm:-rotate-1 hover:rotate-0' : 'sm:rotate-1 hover:rotate-0';

                    return (
                      <Link
                        key={proj.id}
                        href={route('projects.show', proj.id)}
                        className={cn('block transition-transform', tilt)}
                      >
                        <BentoCard
                          surface={surface}
                          elevation="hard"
                          padding="md"
                          className="flex h-full min-h-[150px] flex-col justify-between"
                        >
                          <div>
                            <p className="font-display text-lg font-extrabold text-[#18181B]">
                              {proj.name}
                            </p>
                            <p className="mt-0.5 text-xs font-medium text-[#18181B]/70">
                              {proj.tasks_count} tugas
                            </p>
                          </div>

                          <div className="space-y-1.5 pt-4">
                            <p className="text-[11px] font-bold tabular-nums text-[#18181B]/80">
                              {proj.completed_tasks_count}/{proj.tasks_count} selesai ({pct}%)
                            </p>
                            <div className="h-2 overflow-hidden rounded-full bg-white/75">
                              <div
                                className="h-full rounded-full bg-[#18181B]"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        </BentoCard>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <BentoCard surface="sunken" elevation="none" padding="md" className="text-center">
                  <p className="text-sm font-semibold text-ink">Belum ada proyek</p>
                  <Link
                    href={route('projects.index')}
                    className="mt-2 inline-block text-xs font-bold text-cobalt hover:underline"
                  >
                    + Buat proyek pertama
                  </Link>
                </BentoCard>
              )}
            </div>

            <CalendarStrip
              selectedDate={selectedDate}
              todayDate={todayDate}
              weekStartDate={weekStartDate}
              weekTaskDates={weekTaskDates}
            />
          </div>

          {/* Right Column: Daily Tasks */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-end justify-between">
              <h2 className="font-display text-base font-bold text-ink">
                Tugas Harian ({dayTasks.length})
              </h2>
              {auth.user.kara_enabled ? <PeekBuddy className="-mb-2 h-10 w-12" /> : null}
            </div>

            <QuickAddTaskForm
              defaultDate={selectedDate}
              projects={projects}
              placeholder="Tambah tugas untuk tanggal ini..."
            />

            {overdueTasks.length > 0 ? (
              <section aria-labelledby="overdue-heading" className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#18181B] bg-coral px-3 py-0.5 text-xs font-bold text-[#18181B]">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Terlambat ({overdueTasks.length})
                </span>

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

            {dayTasks.length > 0 ? (
              <div className="space-y-2">
                {dayTasks.map((task) => (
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
                <CheckCircle2 className="mx-auto h-8 w-8 text-sage-edge" />
                <p className="mt-2 font-display text-base font-bold text-ink">
                  Belum ada tugas untuk tanggal ini
                </p>
                <p className="mt-1 text-sm text-ink-muted">
                  Tambahkan satu tugas di kolom di atas untuk mulai menata harimu.
                </p>
              </BentoCard>
            )}

            <button
              type="button"
              onClick={() => setShowCaptureModal(true)}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line bg-surface/60 py-3 text-xs font-bold text-ink-muted transition-colors hover:border-[#18181B] hover:text-ink"
            >
              <Plus className="h-4 w-4" />
              Tambah tugas cepat (Ctrl+K)
            </button>
          </div>
        </div>
      </div>

      <QuickCaptureModal
        open={showCaptureModal}
        onClose={() => setShowCaptureModal(false)}
      />

      {undoToast ? (
        <div className="fixed bottom-20 right-4 z-40 flex items-center gap-3 rounded-full bg-[#18181B] px-4 py-2.5 text-sm font-medium text-white shadow-hard md:bottom-6 md:right-6">
          <span>{undoToast.message}</span>
          <button
            type="button"
            onClick={undoToast.action}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-lime px-2.5 py-0.5 text-xs font-bold text-[#18181B] hover:opacity-90"
          >
            <RotateCcw className="h-3 w-3" />
            Undo
          </button>
        </div>
      ) : null}
    </AppLayout>
  );
}
