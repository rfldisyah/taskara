import { Head, Link, router, useForm } from '@inertiajs/react';
import { Archive, FolderKanban, Plus, RotateCcw } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { BentoCard } from '@/Components/ui/BentoCard';
import { Input } from '@/Components/ui/Input';
import { Modal } from '@/Components/ui/Modal';
import { PillButton } from '@/Components/ui/PillButton';
import AppLayout from '@/Layouts/AppLayout';
import { cn } from '@/lib/cn';
import { themeStyle, type ProjectTheme } from '@/lib/tokens';
import type { ProjectListItem } from '@/types';

interface ProjectsIndexProps {
  projects: ProjectListItem[];
}

const ICONS = ['📁', '💼', '📚', '🌿', '🚀', '🎨', '💡', '🏠'] as const;
const THEMES: { id: ProjectTheme; label: string; bg: string }[] = [
  { id: 'periwinkle', label: 'Periwinkle', bg: 'bg-[#A5B4FC]' },
  { id: 'butter', label: 'Butter', bg: 'bg-[#FDE68A]' },
  { id: 'sage', label: 'Sage', bg: 'bg-[#A7F3D0]' },
  { id: 'peach', label: 'Peach', bg: 'bg-[#FED7AA]' },
  { id: 'sky', label: 'Sky', bg: 'bg-[#BAE6FD]' },
];

export default function ProjectsIndex({ projects }: ProjectsIndexProps) {
  const [showCreateModal, setShowCreateModal] = useState(false);

  const form = useForm<{
    name: string;
    description: string;
    icon: string;
    color_theme: ProjectTheme;
  }>({
    name: '',
    description: '',
    icon: '📁',
    color_theme: 'periwinkle',
  });

  const activeProjects = projects.filter((p) => p.archived_at === null);
  const archivedProjects = projects.filter((p) => p.archived_at !== null);

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    form.post(route('projects.store'), {
      onSuccess: () => {
        setShowCreateModal(false);
        form.reset();
      },
    });
  };

  const handleUnarchive = (projectId: string) => {
    router.patch(
      route('projects.update', projectId),
      { archived: false },
      { preserveScroll: true },
    );
  };

  return (
    <AppLayout>
      <Head title="Proyek" />

      <div className="mx-auto max-w-5xl space-y-8">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-ink bg-brand">
              <FolderKanban className="h-5 w-5 text-ink" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-bold text-ink md:text-3xl">
                Proyek
              </h1>
              <p className="text-sm text-ink-muted">
                Kelola proyek dengan papan Kanban & daftar tugas terstruktur.
              </p>
            </div>
          </div>

          <PillButton onClick={() => setShowCreateModal(true)}>
            <Plus className="h-4 w-4" />
            Proyek Baru
          </PillButton>
        </header>

        {activeProjects.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeProjects.map((project) => {
              const pct =
                project.tasks_count > 0
                  ? Math.round((project.completed_tasks_count / project.tasks_count) * 100)
                  : 0;
              const style = themeStyle[project.color_theme];

              return (
                <Link
                  key={project.id}
                  href={route('projects.show', project.id)}
                  className="group block"
                >
                  <BentoCard
                    surface="default"
                    elevation="hard"
                    padding="none"
                    className="overflow-hidden transition-transform group-hover:-translate-y-0.5"
                  >
                    <div className={cn('border-b-2 border-ink px-5 py-4', style.header)}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-2xl">{project.icon ?? '📁'}</span>
                        <span className="rounded-full border border-ink bg-surface px-2.5 py-0.5 text-xs font-bold tabular-nums text-ink">
                          {project.completed_tasks_count}/{project.tasks_count}
                        </span>
                      </div>
                      <h2 className="mt-2 font-display text-lg font-bold text-ink">
                        {project.name}
                      </h2>
                    </div>

                    <div className="space-y-3 p-5">
                      <p className="line-clamp-2 min-h-[2.5rem] text-sm text-ink-muted">
                        {project.description || 'Klik untuk membuka papan Kanban & daftar tugas.'}
                      </p>

                      <div className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold text-ink-soft">
                          <span>Progres</span>
                          <span className="tabular-nums">{pct}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full border border-ink bg-canvas-sunken">
                          <div
                            className="h-full bg-brand-strong transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </BentoCard>
                </Link>
              );
            })}
          </div>
        ) : (
          <BentoCard surface="sunken" elevation="none" className="text-center">
            <FolderKanban className="mx-auto h-8 w-8 text-ink-muted" />
            <p className="mt-2 font-display text-base font-bold text-ink">
              Belum ada proyek
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Buat proyek pertamamu untuk mengatur tugas dalam papan Kanban.
            </p>
          </BentoCard>
        )}

        {archivedProjects.length > 0 ? (
          <section className="space-y-3">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink-muted">
              <Archive className="h-4 w-4" />
              Diarsipkan ({archivedProjects.length})
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {archivedProjects.map((project) => (
                <div
                  key={project.id}
                  className="flex items-center justify-between rounded-2xl border-[1.5px] border-line bg-canvas-sunken px-4 py-3"
                >
                  <div className="flex items-center gap-2.5">
                    <span>{project.icon ?? '📁'}</span>
                    <span className="text-sm font-semibold text-ink-soft">
                      {project.name}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleUnarchive(project.id)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-semibold text-ink hover:border-ink"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Pulihkan
                  </button>
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      <Modal
        open={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Buat Proyek Baru"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            label="Nama Proyek"
            name="name"
            value={form.data.name}
            onChange={(e) => form.setData('name', e.target.value)}
            placeholder="Contoh: Redesign Portofolio"
            required
            autoFocus
            error={form.errors.name}
          />

          <Input
            label="Deskripsi (opsional)"
            name="description"
            value={form.data.description}
            onChange={(e) => form.setData('description', e.target.value)}
            placeholder="Catatan singkat tentang proyek ini"
          />

          <div className="space-y-1.5">
            <span className="block text-sm font-semibold text-ink">Ikon</span>
            <div className="flex flex-wrap gap-2">
              {ICONS.map((icon) => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => form.setData('icon', icon)}
                  className={cn(
                    'flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border-2 text-lg',
                    form.data.icon === icon
                      ? 'border-ink bg-brand-tint shadow-hard-sm'
                      : 'border-line bg-surface hover:border-ink/50',
                  )}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block text-sm font-semibold text-ink">Warna Tema</span>
            <div className="grid grid-cols-5 gap-2">
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => form.setData('color_theme', theme.id)}
                  className={cn(
                    'flex cursor-pointer flex-col items-center gap-1 rounded-xl border-2 p-2',
                    form.data.color_theme === theme.id
                      ? 'border-ink bg-canvas-sunken shadow-hard-sm'
                      : 'border-line bg-surface',
                  )}
                >
                  <span className={cn('h-6 w-6 rounded-full border border-ink', theme.bg)} />
                  <span className="text-[11px] font-semibold text-ink">{theme.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <PillButton variant="secondary" onClick={() => setShowCreateModal(false)}>
              Batal
            </PillButton>
            <PillButton type="submit" disabled={form.processing}>
              {form.processing ? 'Membuat...' : 'Buat Proyek'}
            </PillButton>
          </div>
        </form>
      </Modal>
    </AppLayout>
  );
}
