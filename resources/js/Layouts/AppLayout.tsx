import { Link, usePage } from '@inertiajs/react';
import {
  CalendarDays,
  FolderKanban,
  LogOut,
  Plus,
  Search,
  Settings,
  Sun,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { TaskaraLogo } from '@/Components/ui/TaskaraLogo';
import { cn } from '@/lib/cn';
import type { PageProps } from '@/types';

interface AppLayoutProps {
  children: ReactNode;
  onQuickCapture?: () => void;
}

export default function AppLayout({ children, onQuickCapture }: AppLayoutProps) {
  const { auth } = usePage<PageProps>().props;
  const currentUrl = usePage().url;

  const navItems = [
    { label: 'Hari Ini', href: route('dashboard'), icon: Sun, match: '/dashboard' },
    { label: 'Proyek', href: route('dashboard'), icon: FolderKanban, match: '/projects' },
    { label: 'Kalender', href: route('dashboard'), icon: CalendarDays, match: '/calendar' },
  ];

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
            onClick={onQuickCapture}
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

            <button
              type="button"
              onClick={onQuickCapture}
              title="Cari (Ctrl+K)"
              aria-label="Cari"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-transparent text-ink-muted transition-all hover:bg-canvas-sunken hover:text-ink"
            >
              <Search className="h-5 w-5" />
            </button>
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
        {children}
      </main>

      {/* Mobile Floating Bottom Pill Bar (< 768px) */}
      <nav
        aria-label="Navigasi mobile"
        className="fixed bottom-4 left-4 right-4 z-30 flex h-16 items-center justify-around rounded-full border-2 border-ink bg-ink px-3 text-canvas shadow-hard md:hidden"
        style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
      >
        <Link
          href={route('dashboard')}
          aria-label="Hari Ini"
          className="flex h-11 w-11 items-center justify-center rounded-full text-canvas/80 hover:text-canvas"
        >
          <Sun className="h-5 w-5" />
        </Link>
        <Link
          href={route('dashboard')}
          aria-label="Proyek"
          className="flex h-11 w-11 items-center justify-center rounded-full text-canvas/80 hover:text-canvas"
        >
          <FolderKanban className="h-5 w-5" />
        </Link>
        <button
          type="button"
          onClick={onQuickCapture}
          aria-label="Tugas Baru"
          className="-mt-6 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-brand text-ink shadow-hard"
        >
          <Plus className="h-6 w-6" />
        </button>
        <Link
          href={route('dashboard')}
          aria-label="Kalender"
          className="flex h-11 w-11 items-center justify-center rounded-full text-canvas/80 hover:text-canvas"
        >
          <CalendarDays className="h-5 w-5" />
        </Link>
        <Link
          href={route('profile.edit')}
          aria-label="Pengaturan"
          className="flex h-11 w-11 items-center justify-center rounded-full text-canvas/80 hover:text-canvas"
        >
          <Settings className="h-5 w-5" />
        </Link>
      </nav>
    </div>
  );
}
