import { Link, useForm, usePage } from '@inertiajs/react';
import {
  FolderKanban,
  HelpCircle,
  Home,
  Inbox,
  LogOut,
  Plus,
  Search,
  Settings,
  Sparkles,
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { QuickCaptureModal } from '@/Components/tasks/QuickCaptureModal';
import { Input } from '@/Components/ui/Input';
import { Modal } from '@/Components/ui/Modal';
import { PillButton } from '@/Components/ui/PillButton';
import { TaskaraLogo } from '@/Components/ui/TaskaraLogo';
import { cn } from '@/lib/cn';
import { themeStyle } from '@/lib/tokens';
import type { PageProps } from '@/types';

interface AppLayoutProps {
  children: ReactNode;
  onQuickCapture?: () => void;
}

export default function AppLayout({ children, onQuickCapture }: AppLayoutProps) {
  const { auth } = usePage<PageProps>().props;
  const currentUrl = usePage().url;
  const [showConvertModal, setShowConvertModal] = useState(false);
  const [showQuickCapture, setShowQuickCapture] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackSent, setFeedbackSent] = useState(false);

  const openQuickCapture = () => {
    if (onQuickCapture) {
      onQuickCapture();
      return;
    }
    setShowQuickCapture(true);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setShowQuickCapture((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const convertForm = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });

  const feedbackForm = useForm({
    category: 'idea',
    message: '',
  });

  const handleConvertDemo = (e: FormEvent) => {
    e.preventDefault();
    convertForm.post(route('demo.convert'), {
      onSuccess: () => {
        setShowConvertModal(false);
        convertForm.reset();
      },
    });
  };

  const handleSendFeedback = (e: FormEvent) => {
    e.preventDefault();
    feedbackForm.post(route('feedback.store'), {
      preserveScroll: true,
      onSuccess: () => {
        feedbackForm.reset('message');
        setFeedbackSent(true);
      },
    });
  };

  const iconNavItems = [
    { label: 'Hari Ini', href: route('today.index'), icon: Home, match: '/today' },
    { label: 'Proyek', href: route('projects.index'), icon: FolderKanban, match: '/projects' },
    { label: 'Inbox', href: route('inbox.index'), icon: Inbox, match: '/inbox' },
    { label: 'Cari Tugas', href: route('tasks.index'), icon: Search, match: '/tasks' },
    { label: 'Pengaturan', href: route('profile.edit'), icon: Settings, match: '/profile' },
  ];

  const projects = auth.projects ?? [];
  const taskStats = auth.taskStats ?? { all: 0, pending: 0, completed: 0, trash: 0 };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Desktop Dual-Rail Sidebar (Image 2 style, >= 768px) */}
      <aside
        aria-label="Navigasi utama"
        className="fixed bottom-0 left-0 top-0 z-30 hidden md:flex"
      >
        {/* Rail 1: Narrow Icon Strip */}
        <div className="flex w-16 flex-col items-center justify-between border-r border-line bg-surface py-5">
          <div className="flex flex-col items-center gap-5">
            <Link href={route('today.index')} aria-label="Taskara">
              <TaskaraLogo compact />
            </Link>

            <nav className="flex flex-col items-center gap-2">
              {iconNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentUrl.startsWith(item.match);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    title={item.label}
                    aria-label={item.label}
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-xl transition-colors',
                      isActive
                        ? 'bg-lime text-[#18181B] border-2 border-[#18181B] shadow-hard-sm'
                        : 'text-ink-muted hover:bg-canvas-sunken hover:text-ink',
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setFeedbackSent(false);
                setShowFeedbackModal(true);
              }}
              title="Kirim Masukan"
              aria-label="Kirim Masukan"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#18181B] text-white transition-transform hover:-translate-y-0.5"
            >
              <HelpCircle className="h-4 w-4" />
            </button>

            <Link
              href={route('logout')}
              method="post"
              as="button"
              title="Keluar"
              aria-label="Keluar"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-ink-muted hover:bg-coral/30 hover:text-ink"
            >
              <LogOut className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Rail 2: Workspace Panel */}
        <div className="flex w-56 flex-col justify-between border-r border-line bg-surface px-4 py-5">
          <div className="space-y-5 overflow-y-auto">
            <div className="px-1">
              <span className="font-display text-lg font-extrabold tracking-tight text-ink">
                Space
              </span>
            </div>

            <button
              type="button"
              onClick={openQuickCapture}
              className="flex w-full cursor-pointer items-center gap-2 rounded-xl border border-line bg-canvas px-3 py-2 text-left text-xs font-medium text-ink-muted transition-colors hover:border-ink/40 hover:text-ink"
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="flex-1 truncate">Quick Capture...</span>
              <kbd className="rounded bg-surface px-1.5 py-0.5 font-mono text-[10px] text-ink-soft">
                ⌘K
              </kbd>
            </button>

            {/* Projects Group */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-ink">Proyek</span>
                <Link
                  href={route('projects.index')}
                  className="text-[11px] font-semibold text-ink-muted hover:text-ink"
                >
                  Semua
                </Link>
              </div>

              <div className="space-y-0.5">
                {projects.slice(0, 5).map((proj) => (
                  <Link
                    key={proj.id}
                    href={route('projects.show', proj.id)}
                    className={cn(
                      'flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-sm font-medium transition-colors',
                      currentUrl.includes(proj.id)
                        ? 'bg-brand-tint font-semibold text-cobalt'
                        : 'text-ink-soft hover:bg-canvas-sunken hover:text-ink',
                    )}
                  >
                    <span
                      className={cn(
                        'h-2.5 w-2.5 shrink-0 rounded-full border border-[#18181B]/40',
                        themeStyle[proj.color_theme].dot,
                      )}
                    />
                    <span className="truncate">{proj.name}</span>
                  </Link>
                ))}

                <Link
                  href={route('projects.index')}
                  className="flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-ink-muted hover:bg-canvas-sunken hover:text-ink"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah proyek baru</span>
                </Link>
              </div>
            </div>

            {/* Tasks Group with Real Stats */}
            <div className="space-y-1.5 border-t border-line pt-4">
              <span className="block px-1 text-xs font-bold text-ink">Tugas</span>

              <div className="space-y-0.5">
                <Link
                  href={route('tasks.index', { status: 'all' })}
                  className="flex items-center justify-between rounded-xl px-2.5 py-1.5 text-sm text-ink-soft hover:bg-canvas-sunken hover:text-ink"
                >
                  <span>Semua</span>
                  <span className="text-xs font-semibold tabular-nums text-ink-muted">
                    {taskStats.all}
                  </span>
                </Link>
                <Link
                  href={route('tasks.index', { status: 'pending' })}
                  className="flex items-center justify-between rounded-xl px-2.5 py-1.5 text-sm text-ink-soft hover:bg-canvas-sunken hover:text-ink"
                >
                  <span>Belum Selesai</span>
                  <span className="text-xs font-semibold tabular-nums text-ink-muted">
                    {taskStats.pending}
                  </span>
                </Link>
                <Link
                  href={route('tasks.index', { status: 'completed' })}
                  className="flex items-center justify-between rounded-xl px-2.5 py-1.5 text-sm text-ink-soft hover:bg-canvas-sunken hover:text-ink"
                >
                  <span>Selesai</span>
                  <span className="text-xs font-semibold tabular-nums text-ink-muted">
                    {taskStats.completed}
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={openQuickCapture}
                  className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs font-semibold text-ink-muted hover:bg-canvas-sunken hover:text-ink"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah tugas baru</span>
                </button>
              </div>
            </div>

            {/* Trash */}
            <div className="border-t border-line pt-3">
              <Link
                href={route('trash.index')}
                className={cn(
                  'flex items-center justify-between rounded-xl px-2.5 py-1.5 text-sm transition-colors',
                  currentUrl.startsWith('/trash')
                    ? 'bg-coral/30 font-semibold text-ink'
                    : 'text-ink-soft hover:bg-canvas-sunken hover:text-ink',
                )}
              >
                <span className="flex items-center gap-2">
                  <Trash2 className="h-3.5 w-3.5" />
                  Tempat Sampah
                </span>
                <span className="text-xs font-semibold tabular-nums text-ink-muted">
                  {taskStats.trash}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="md:pl-72">
        <div className="mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-6 md:px-8 md:pb-10 md:pt-8">
          {auth.user.is_demo ? (
            <div className="mb-6 flex flex-col items-start justify-between gap-3 rounded-2xl border-2 border-[#18181B] bg-butter px-4 py-3 shadow-hard-sm sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#18181B]">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>
                  Kamu sedang mencoba <strong>Demo Instan</strong> (akun sementara dihapus otomatis dalam 24 jam).
                </span>
              </div>
              <PillButton
                size="sm"
                variant="dark"
                onClick={() => setShowConvertModal(true)}
                className="shrink-0"
              >
                Simpan akun ini
              </PillButton>
            </div>
          ) : null}

          {children}
        </div>
      </main>

      {/* Mobile Clean 4-Tab Bottom Bar (< 768px) */}
      <nav
        aria-label="Navigasi mobile"
        className="fixed bottom-0 left-0 right-0 z-30 flex h-16 items-center justify-around border-t border-line bg-surface px-2 md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <Link
          href={route('today.index')}
          className={cn(
            'flex min-w-[64px] flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-semibold',
            currentUrl.startsWith('/today') ? 'text-cobalt' : 'text-ink-muted',
          )}
        >
          <Home className="h-5 w-5" />
          <span>Hari Ini</span>
        </Link>
        <Link
          href={route('inbox.index')}
          className={cn(
            'flex min-w-[64px] flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-semibold',
            currentUrl.startsWith('/inbox') ? 'text-cobalt' : 'text-ink-muted',
          )}
        >
          <Inbox className="h-5 w-5" />
          <span>Inbox</span>
        </Link>
        <Link
          href={route('projects.index')}
          className={cn(
            'flex min-w-[64px] flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-semibold',
            currentUrl.startsWith('/projects') ? 'text-cobalt' : 'text-ink-muted',
          )}
        >
          <FolderKanban className="h-5 w-5" />
          <span>Proyek</span>
        </Link>
        <Link
          href={route('profile.edit')}
          className={cn(
            'flex min-w-[64px] flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-semibold',
            currentUrl.startsWith('/profile') ? 'text-cobalt' : 'text-ink-muted',
          )}
        >
          <UserIcon className="h-5 w-5" />
          <span>Profil</span>
        </Link>
      </nav>

      {/* Convert Demo Modal */}
      <Modal
        open={showConvertModal}
        onClose={() => setShowConvertModal(false)}
        title="Simpan Akun Demo"
      >
        <form onSubmit={handleConvertDemo} className="space-y-4">
          <p className="text-sm text-ink-soft">
            Buat akun permanen agar semua proyek dan tugas yang sudah kamu buat tidak ikut terhapus.
          </p>
          <Input
            label="Nama"
            name="name"
            value={convertForm.data.name}
            onChange={(e) => convertForm.setData('name', e.target.value)}
            placeholder="Namamu"
            required
            error={convertForm.errors.name}
          />
          <Input
            label="Email"
            type="email"
            name="email"
            value={convertForm.data.email}
            onChange={(e) => convertForm.setData('email', e.target.value)}
            placeholder="nama@email.com"
            required
            error={convertForm.errors.email}
          />
          <Input
            label="Kata Sandi"
            type="password"
            name="password"
            value={convertForm.data.password}
            onChange={(e) => convertForm.setData('password', e.target.value)}
            placeholder="Minimal 8 karakter"
            required
            error={convertForm.errors.password}
          />
          <Input
            label="Konfirmasi Kata Sandi"
            type="password"
            name="password_confirmation"
            value={convertForm.data.password_confirmation}
            onChange={(e) => convertForm.setData('password_confirmation', e.target.value)}
            placeholder="Ulangi kata sandi"
            required
            error={convertForm.errors.password_confirmation}
          />
          <div className="flex justify-end gap-2 pt-2">
            <PillButton variant="secondary" onClick={() => setShowConvertModal(false)}>
              Batal
            </PillButton>
            <PillButton type="submit" disabled={convertForm.processing}>
              {convertForm.processing ? 'Menyimpan...' : 'Simpan Permanen'}
            </PillButton>
          </div>
        </form>
      </Modal>

      {/* Feedback Modal (? button) */}
      <Modal
        open={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
        title="Kirim Masukan"
      >
        {feedbackSent ? (
          <div className="space-y-4 text-center">
            <p className="text-sm font-medium text-ink">
              Terima kasih! Masukanmu sudah kami terima.
            </p>
            <PillButton onClick={() => setShowFeedbackModal(false)}>Tutup</PillButton>
          </div>
        ) : (
          <form onSubmit={handleSendFeedback} className="space-y-4">
            <select
              value={feedbackForm.data.category}
              onChange={(e) => feedbackForm.setData('category', e.target.value)}
              aria-label="Kategori masukan"
              className="w-full rounded-[14px] border-2 border-line bg-surface px-3 py-2 text-sm font-medium text-ink focus:border-ink focus:outline-none"
            >
              <option value="idea">Ide Fitur</option>
              <option value="bug">Laporan Bug</option>
              <option value="other">Lainnya</option>
            </select>
            <textarea
              rows={3}
              value={feedbackForm.data.message}
              onChange={(e) => feedbackForm.setData('message', e.target.value)}
              placeholder="Ceritakan saran atau kendala yang kamu temui..."
              required
              className="w-full rounded-[14px] border-2 border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
            <div className="flex justify-end gap-2">
              <PillButton variant="secondary" onClick={() => setShowFeedbackModal(false)}>
                Batal
              </PillButton>
              <PillButton type="submit" disabled={feedbackForm.processing}>
                {feedbackForm.processing ? 'Mengirim...' : 'Kirim Masukan'}
              </PillButton>
            </div>
          </form>
        )}
      </Modal>

      <QuickCaptureModal
        open={showQuickCapture}
        onClose={() => setShowQuickCapture(false)}
      />
    </div>
  );
}
