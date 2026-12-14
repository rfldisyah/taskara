import { Link, useForm, usePage } from '@inertiajs/react';
import {
  CalendarDays,
  FolderKanban,
  Inbox,
  LogOut,
  Plus,
  Search,
  Settings,
  Sparkles,
  Sun,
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

  const handleConvertDemo = (e: FormEvent) => {
    e.preventDefault();
    convertForm.post(route('demo.convert'), {
      onSuccess: () => {
        setShowConvertModal(false);
        convertForm.reset();
      },
    });
  };

  const navItems = [
    { label: 'Hari Ini', href: route('today.index'), icon: Sun, match: '/today' },
    { label: 'Inbox', href: route('inbox.index'), icon: Inbox, match: '/inbox' },
    { label: 'Proyek', href: route('projects.index'), icon: FolderKanban, match: '/projects' },
    { label: 'Kalender', href: route('today.index'), icon: CalendarDays, match: '/calendar' },
  ];

  const projects = auth.projects ?? [];

  const initials = auth.user.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Desktop & Tablet Floating Icon-Rail (>= 768px) */}
      <aside
        aria-label="Navigasi utama"
        className="fixed left-4 top-4 bottom-4 z-30 hidden w-20 flex-col items-center justify-between rounded-3xl border-2 border-ink bg-surface py-5 shadow-hard md:flex"
      >
        <div className="flex flex-col items-center gap-4">
          <Link href={route('dashboard')} aria-label="Taskara" className="px-1">
            <TaskaraLogo compact />
          </Link>

          <button
            type="button"
            onClick={openQuickCapture}
            title="Tugas Baru (Ctrl+K)"
            aria-label="Tugas Baru"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-ink text-canvas shadow-hard-sm transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Plus className="h-5 w-5" />
          </button>

          <nav className="mt-2 flex flex-col items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentUrl.startsWith(item.match);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  title={item.label}
                  aria-label={item.label}
                  className={cn(
                    'flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all',
                    isActive
                      ? 'border-ink bg-brand text-ink shadow-hard-sm'
                      : 'border-transparent text-ink-muted hover:bg-canvas-sunken hover:text-ink',
                  )}
                >
                  <Icon className="h-5 w-5" />
                </Link>
              );
            })}

            <Link
              href={route('tasks.index')}
              title="Cari & Filter Tugas"
              aria-label="Cari Tugas"
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all',
                currentUrl.startsWith('/tasks') || currentUrl.startsWith('/trash')
                  ? 'border-ink bg-brand text-ink shadow-hard-sm'
                  : 'border-transparent text-ink-muted hover:bg-canvas-sunken hover:text-ink',
              )}
            >
              <Search className="h-5 w-5" />
            </Link>

            {projects.length > 0 ? (
              <div className="mt-1 flex flex-col items-center gap-1.5 border-t border-line pt-2.5">
                {projects.slice(0, 5).map((proj) => (
                  <Link
                    key={proj.id}
                    href={route('projects.show', proj.id)}
                    title={proj.name}
                    aria-label={`Proyek ${proj.name}`}
                    className={cn(
                      'h-3.5 w-3.5 rounded-full border-[1.5px] border-ink transition-transform hover:scale-125',
                      themeStyle[proj.color_theme].dot,
                      currentUrl.includes(proj.id) && 'ring-2 ring-ink ring-offset-1',
                    )}
                  />
                ))}
              </div>
            ) : null}
          </nav>
        </div>

        <div className="flex flex-col items-center gap-2">
          <Link
            href={route('profile.edit')}
            title="Pengaturan"
            aria-label="Pengaturan"
            className={cn(
              'flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all',
              currentUrl.startsWith('/profile')
                ? 'border-ink bg-brand text-ink shadow-hard-sm'
                : 'border-transparent text-ink-muted hover:bg-canvas-sunken hover:text-ink',
            )}
          >
            <Settings className="h-5 w-5" />
          </Link>

          <Link
            href={route('logout')}
            method="post"
            as="button"
            title="Keluar"
            aria-label="Keluar"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-transparent text-ink-muted transition-all hover:bg-coral/40 hover:text-ink"
          >
            <LogOut className="h-5 w-5" />
          </Link>

          <div
            title={auth.user.name}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-brand-soft text-xs font-bold text-ink"
          >
            {initials}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="mx-auto max-w-[1440px] px-4 pb-28 pt-6 md:pl-28 md:pr-8 md:pb-10 md:pt-8">
        {auth.user.is_demo ? (
          <div className="mb-6 flex flex-col items-start justify-between gap-3 rounded-2xl border-2 border-ink bg-butter px-4 py-3 shadow-hard-sm sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5 text-sm font-medium text-ink">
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
      </main>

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

      {/* Mobile Floating Bottom Pill Bar (< 768px) */}
      <nav
        aria-label="Navigasi mobile"
        className="fixed bottom-4 left-4 right-4 z-30 flex h-16 items-center justify-around rounded-full border-2 border-ink bg-ink px-3 text-canvas shadow-hard md:hidden"
        style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
      >
        <Link
          href={route('today.index')}
          aria-label="Hari Ini"
          className="flex h-11 w-11 items-center justify-center rounded-full text-canvas/80 hover:text-canvas"
        >
          <Sun className="h-5 w-5" />
        </Link>
        <Link
          href={route('inbox.index')}
          aria-label="Inbox"
          className="flex h-11 w-11 items-center justify-center rounded-full text-canvas/80 hover:text-canvas"
        >
          <Inbox className="h-5 w-5" />
        </Link>
        <button
          type="button"
          onClick={openQuickCapture}
          aria-label="Tugas Baru"
          className="-mt-6 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-brand text-ink shadow-hard"
        >
          <Plus className="h-6 w-6" />
        </button>
        <Link
          href={route('projects.index')}
          aria-label="Proyek"
          className="flex h-11 w-11 items-center justify-center rounded-full text-canvas/80 hover:text-canvas"
        >
          <FolderKanban className="h-5 w-5" />
        </Link>
        <Link
          href={route('profile.edit')}
          aria-label="Pengaturan"
          className="flex h-11 w-11 items-center justify-center rounded-full text-canvas/80 hover:text-canvas"
        >
          <Settings className="h-5 w-5" />
        </Link>
      </nav>
      <QuickCaptureModal
        open={showQuickCapture}
        onClose={() => setShowQuickCapture(false)}
      />
    </div>
  );
}
