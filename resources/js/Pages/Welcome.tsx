import { Head, Link } from '@inertiajs/react';
import { BentoCard } from '@/Components/ui/BentoCard';
import { PillButton } from '@/Components/ui/PillButton';
import { TaskaraLogo } from '@/Components/ui/TaskaraLogo';
import type { PageProps } from '@/types';

interface WelcomeProps {
  auth: PageProps['auth'] | { user: null };
}

export default function Welcome({ auth }: WelcomeProps) {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Head title="Taskara — Kerja tertata, hidup lebih ringan" />

      <header className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-6 md:px-8">
        <TaskaraLogo />
        <nav className="flex items-center gap-3">
          {auth.user ? (
            <Link href={route('dashboard')}>
              <PillButton size="sm">Buka Aplikasi</PillButton>
            </Link>
          ) : (
            <>
              <Link href={route('login')}>
                <PillButton variant="ghost" size="sm">
                  Masuk
                </PillButton>
              </Link>
              <Link href={route('register')}>
                <PillButton size="sm">Mulai Gratis</PillButton>
              </Link>
            </>
          )}
        </nav>
      </header>

      <main className="mx-auto max-w-[1200px] px-4 py-12 md:px-8 md:py-20">
        <BentoCard surface="brand" elevation="hardLg" padding="lg" className="max-w-3xl">
          <p className="inline-block rounded-full border-2 border-ink bg-butter px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            Gratis Sepenuhnya
          </p>
          <h1 className="mt-5 font-display text-4xl tracking-tight text-ink md:text-6xl">
            <span className="font-light">Kerja tertata, </span>
            <span className="font-extrabold">hidup lebih ringan.</span>
          </h1>
          <p className="mt-4 max-w-xl text-base text-ink-soft">
            Aplikasi manajemen tugas pribadi yang hangat, cepat, dan menyenangkan dipakai setiap hari.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={route('register')}>
              <PillButton size="lg">Mulai Gratis</PillButton>
            </Link>
            <Link href={route('login')}>
              <PillButton variant="secondary" size="lg">
                Masuk
              </PillButton>
            </Link>
          </div>
        </BentoCard>
      </main>
    </div>
  );
}
