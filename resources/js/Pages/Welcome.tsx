import { Head, Link } from '@inertiajs/react';
import {
  CalendarCheck,
  CheckCircle2,
  Flame,
  Layers,
  ShieldCheck,
  Sparkles,
  Timer,
  WifiOff,
  Zap,
} from 'lucide-react';
import { MiniPlayground } from '@/Components/landing/MiniPlayground';
import { BentoCard } from '@/Components/ui/BentoCard';
import { PillButton } from '@/Components/ui/PillButton';
import { TaskaraLogo } from '@/Components/ui/TaskaraLogo';
import type { PageProps } from '@/types';

interface WelcomeProps {
  auth: PageProps['auth'] | { user: null };
}

const FEATURES = [
  {
    title: 'Quick Capture Natural',
    description:
      'Ketik "review desain besok jam 3 !tinggi #kerja" dan tugas langsung terbentuk lengkap.',
    surface: 'brand' as const,
    icon: Zap,
  },
  {
    title: 'Halaman Hari Ini',
    description:
      'Sapaan hangat, strip kalender mingguan, dan daftar terfokus agar kamu tahu harus mulai dari mana.',
    surface: 'butter' as const,
    icon: CalendarCheck,
  },
  {
    title: 'Kanban & List Proyek',
    description:
      'Atur proyek dengan papan Kanban drag-and-drop atau tampilan daftar, lengkap dengan warna tema sendiri.',
    surface: 'sage' as const,
    icon: Layers,
  },
  {
    title: 'Offline-First PWA',
    description:
      'Catat dan selesaikan tugas meski tanpa sinyal. Data otomatis tersinkron saat kembali online.',
    surface: 'sky' as const,
    icon: WifiOff,
  },
  {
    title: 'Mode Fokus',
    description:
      'Timer ring tenang 25 atau 50 menit untuk satu tugas pada satu waktu, tanpa gangguan.',
    surface: 'peach' as const,
    icon: Timer,
  },
  {
    title: 'Streak & Rekap Ramah',
    description:
      'Rayakan progres harian dengan streak yang manusiawi — lengkap dengan 1 hari istirahat per minggu.',
    surface: 'blush' as const,
    icon: Sparkles,
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Taskara',
  applicationCategory: 'ProductivityApplication',
  operatingSystem: 'Web, Android, iOS',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'IDR',
  },
  description:
    'Aplikasi manajemen tugas pribadi yang hangat, cepat, offline-first, dan gratis sepenuhnya.',
};

export default function Welcome({ auth }: WelcomeProps) {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Head title="Taskara — Kerja tertata, hidup lebih ringan">
        <meta
          name="description"
          content="Taskara adalah aplikasi manajemen tugas pribadi yang hangat, cepat, mendukung quick capture bahasa Indonesia, Kanban, dan PWA offline-first. Gratis sepenuhnya."
        />
        <meta property="og:title" content="Taskara — Kerja tertata, hidup lebih ringan" />
        <meta
          property="og:description"
          content="Catat tugas secepat kilat, fokus di halaman Hari Ini, dan kelola proyek tanpa iklan atau paywall."
        />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Head>

      {/* Navbar */}
      <header className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-5 md:px-8">
        <Link href="/" aria-label="Beranda Taskara">
          <TaskaraLogo />
        </Link>

        <nav className="flex items-center gap-2 sm:gap-3">
          <a
            href="#playground"
            className="hidden rounded-full px-4 py-2 text-sm font-semibold text-ink-soft hover:bg-canvas-sunken hover:text-ink sm:inline-block"
          >
            Playground
          </a>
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

      <main className="mx-auto max-w-[1200px] space-y-16 px-4 pb-20 pt-6 md:space-y-24 md:px-8 md:pt-12">
        {/* Hero */}
        <section className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-butter px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-ink shadow-hard-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Gratis Sepenuhnya • Tanpa Iklan
            </span>

            <h1 className="mt-5 font-display text-4xl leading-[1.1] tracking-tight text-ink md:text-6xl">
              <span className="font-light">Kerja tertata, </span>
              <span className="relative inline-block font-extrabold">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 -z-0 h-4 rounded-md bg-brand md:h-5"
                />
                <span className="relative z-10">hidup lebih ringan.</span>
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
              Aplikasi manajemen tugas pribadi yang hangat, cepat, dan menyenangkan dipakai setiap hari. Catat tugas dalam 5 detik, tahu apa yang penting hari ini, dan tetap jalan tanpa internet.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href={auth.user ? route('dashboard') : route('register')}>
                <PillButton size="lg">
                  {auth.user ? 'Lanjut ke Hari Ini' : 'Mulai Gratis'}
                </PillButton>
              </Link>
              {!auth.user ? (
                <Link href={route('demo.store')} method="post" as="button">
                  <PillButton variant="secondary" size="lg">
                    Coba Demo Instan
                  </PillButton>
                </Link>
              ) : null}
              <a
                href="#playground"
                className="px-2 py-2 text-sm font-semibold text-ink-soft hover:text-ink hover:underline"
              >
                Lihat Playground
              </a>
            </div>
          </div>

          {/* Hero Preview Mockup */}
          <div className="lg:col-span-5">
            <BentoCard surface="brand" elevation="hardLg" padding="md" className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
                    Hari Ini
                  </p>
                  <p className="font-display text-xl font-bold text-ink">
                    Halo, Refaldi!
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-butter px-3 py-1 text-xs font-bold text-ink">
                  <Flame className="h-3.5 w-3.5" />
                  5 hari streak
                </span>
              </div>

              <div className="rounded-2xl border-2 border-ink bg-surface p-3">
                <p className="text-xs font-medium text-ink-muted">Quick Capture</p>
                <p className="mt-1 text-sm font-medium text-ink">
                  review desain{' '}
                  <span className="rounded-md bg-brand-tint px-1.5 py-0.5 text-xs font-semibold text-brand-ink">
                    besok 15:00
                  </span>{' '}
                  <span className="rounded-md bg-peach px-1.5 py-0.5 text-xs font-semibold text-ink">
                    !tinggi
                  </span>{' '}
                  <span className="rounded-md bg-sky px-1.5 py-0.5 text-xs font-semibold text-ink">
                    #kerja
                  </span>
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3 rounded-2xl border-[1.5px] border-ink bg-surface px-3.5 py-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-sage-edge" />
                  <span className="flex-1 text-sm font-medium text-ink-muted line-through">
                    Susun jadwal sprint mingguan
                  </span>
                  <span className="rounded-full bg-sage px-2 py-0.5 text-[11px] font-semibold">
                    Done
                  </span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border-[1.5px] border-ink bg-surface px-3.5 py-2.5">
                  <span className="h-5 w-5 shrink-0 rounded-full border-2 border-ink bg-butter/40" />
                  <span className="flex-1 text-sm font-semibold text-ink">
                    Finalisasi desain UI Taskara
                  </span>
                  <span className="rounded-full bg-butter px-2 py-0.5 text-[11px] font-semibold">
                    14:00
                  </span>
                </div>
              </div>
            </BentoCard>
          </div>
        </section>

        {/* Bento Feature Showcase */}
        <section aria-labelledby="fitur-heading" className="space-y-6">
          <div className="max-w-2xl">
            <h2 id="fitur-heading" className="font-display text-2xl font-bold text-ink md:text-3xl">
              Sedikit fitur, tapi semuanya terasa pas.
            </h2>
            <p className="mt-2 text-sm text-ink-muted md:text-base">
              Dirancang agar tidak membuatmu kewalahan saat membuka daftar tugas.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <BentoCard
                  key={feature.title}
                  surface={feature.surface}
                  elevation="hard"
                  padding="md"
                  className="flex flex-col justify-between gap-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-ink bg-surface">
                    <Icon className="h-5 w-5 text-ink" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                      {feature.description}
                    </p>
                  </div>
                </BentoCard>
              );
            })}
          </div>
        </section>

        {/* Mini-Playground */}
        <section id="playground" aria-labelledby="playground-heading" className="space-y-4">
          <div className="max-w-2xl">
            <h2 id="playground-heading" className="font-display text-2xl font-bold text-ink md:text-3xl">
              Rasakan langsung sebelum mendaftar
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted md:text-base">
              Seret kartu antar kolom atau klik tombol panah untuk memindahkan status tugas.
            </p>
          </div>

          <MiniPlayground />
        </section>

        {/* Gratis Section */}
        <section aria-labelledby="gratis-heading">
          <BentoCard surface="default" elevation="hardLg" padding="lg">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ink bg-sage px-3 py-0.5 text-xs font-bold text-ink">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Komitmen Kami
                </span>
                <h2 id="gratis-heading" className="font-display text-2xl font-bold text-ink md:text-3xl">
                  Gratis. Tanpa iklan. Datamu milikmu.
                </h2>
                <p className="text-sm leading-relaxed text-ink-soft md:text-base">
                  Tidak ada paket Pro yang mengunci fitur dasar, tidak ada iklan pelacak, dan kamu bisa mengekspor atau menghapus seluruh datamu kapan saja.
                </p>
              </div>

              <div className="shrink-0">
                <Link href={auth.user ? route('dashboard') : route('register')}>
                  <PillButton size="lg">
                    {auth.user ? 'Buka Taskara' : 'Buat Akun Gratis'}
                  </PillButton>
                </Link>
              </div>
            </div>
          </BentoCard>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-line bg-surface/60">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-ink-muted sm:flex-row sm:items-center md:px-8">
          <div className="flex items-center gap-3">
            <TaskaraLogo compact />
            <span>• Kerja tertata, hidup lebih ringan.</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-medium">
            <Link href={route('about')} className="hover:text-ink hover:underline">
              Tentang
            </Link>
            <Link href={route('privacy')} className="hover:text-ink hover:underline">
              Kebijakan Privasi
            </Link>
            <Link href={route('terms')} className="hover:text-ink hover:underline">
              Syarat Layanan
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
