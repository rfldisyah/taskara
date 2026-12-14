import { Head, Link } from '@inertiajs/react';
import { motion, useReducedMotion } from 'motion/react';
import { CloverBuddy, FloralDoodle } from '@/Components/illustrations/KaraBuddies';
import { MiniPlayground } from '@/Components/landing/MiniPlayground';
import { BentoCard } from '@/Components/ui/BentoCard';
import { PillButton } from '@/Components/ui/PillButton';
import { TaskaraLogo } from '@/Components/ui/TaskaraLogo';
import type { PageProps } from '@/types';

interface WelcomeProps {
  auth: PageProps['auth'] | { user: null };
}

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
    'Aplikasi manajemen tugas pribadi yang hangat, cepat, mendukung quick capture bahasa Indonesia, dan gratis sepenuhnya.',
};

const FLOATING_PILLS = [
  { label: 'Quick Capture', bg: 'bg-[#94A3FF]', rotate: '-rotate-6' },
  { label: 'Kanban Drag & Drop', bg: 'bg-lime', rotate: 'rotate-3' },
  { label: 'Hari Ini', bg: 'bg-blush', rotate: '-rotate-3' },
  { label: 'Subtask', bg: 'bg-butter', rotate: 'rotate-6' },
  { label: 'Inbox', bg: 'bg-sage', rotate: '-rotate-2' },
  { label: 'Ekspor JSON & CSV', bg: 'bg-sky', rotate: 'rotate-2' },
  { label: 'Demo Instan', bg: 'bg-peach', rotate: '-rotate-3' },
];

export default function Welcome({ auth }: WelcomeProps) {
  const reduced = useReducedMotion();

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Head title="Taskara: Kerja tertata, hidup lebih ringan">
        <meta
          name="description"
          content="Taskara adalah aplikasi manajemen tugas pribadi yang hangat, cepat, mendukung quick capture bahasa Indonesia, Kanban, dan gratis sepenuhnya."
        />
        <meta property="og:title" content="Taskara: Kerja tertata, hidup lebih ringan" />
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

      <main className="mx-auto max-w-[1200px] space-y-14 px-4 pb-20 pt-6 md:space-y-20 md:px-8 md:pt-10">
        {/* Editorial Neo Hero with Inline Icon Blocks (Image 3 inspired) */}
        <motion.section
          className="mx-auto max-w-4xl text-center"
          initial={reduced ? undefined : { opacity: 0, y: 16 }}
          animate={reduced ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <h1 className="font-display text-4xl font-bold leading-[1.15] tracking-tight text-ink sm:text-5xl md:text-6xl">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              <span>Atur</span>
              <span
                aria-hidden="true"
                className="inline-flex h-11 items-center gap-2 rounded-2xl border-2 border-[#18181B] bg-[#94A3FF] px-3.5 shadow-hard-sm sm:h-14"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#18181B]" fill="currentColor">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2v5M12 17v5M2 12h5M17 12h5M4.9 4.9l3.5 3.5M15.6 15.6l3.5 3.5M19.1 4.9l-3.5 3.5M8.4 15.6l-3.5 3.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#18181B]" fill="currentColor">
                  <circle cx="8" cy="8" r="4" />
                  <circle cx="16" cy="8" r="4" />
                  <circle cx="8" cy="16" r="4" />
                  <circle cx="16" cy="16" r="4" />
                </svg>
              </span>
              <span>harimu,</span>
            </span>
            <br />
            <span className="mt-2 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#18181B] bg-sage shadow-hard-sm sm:h-14 sm:w-14"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#18181B]" fill="currentColor">
                  <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
                </svg>
              </span>
              <span>kerja</span>
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-16 items-center justify-center rounded-2xl border-2 border-[#18181B] bg-butter shadow-hard-sm sm:h-14 sm:w-20"
              >
                <span className="h-5 w-5 rounded-full border-4 border-[#18181B]" />
              </span>
              <span>lebih ringan.</span>
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base text-ink-soft md:text-lg">
            Catat tugas dengan bahasa natural Indonesia, fokus di halaman Hari Ini, dan kelola proyek dengan Kanban. Gratis tanpa iklan.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href={auth.user ? route('dashboard') : route('register')}>
              <PillButton size="lg">
                {auth.user ? 'Buka Aplikasi' : 'Mulai Gratis'}
              </PillButton>
            </Link>
            {!auth.user ? (
              <Link href={route('demo.store')} method="post" as="button">
                <PillButton variant="lime" size="lg">
                  Coba Demo Instan
                </PillButton>
              </Link>
            ) : null}
            <a
              href="#playground"
              className="px-3 py-2 text-sm font-semibold text-ink-soft hover:text-ink hover:underline"
            >
              Lihat Playground
            </a>
          </div>
        </motion.section>

        {/* Asymmetric Bento Grid (Image 3 inspired, non-monotonous) */}
        <section aria-labelledby="fitur-heading" className="space-y-4">
          <h2 id="fitur-heading" className="sr-only">
            Fitur Utama Taskara
          </h2>

          {/* Row 1: 4 Colorful Cards with Varied Watermarks */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <BentoCard
              surface="peach"
              elevation="hard"
              padding="md"
              className="relative flex min-h-[210px] flex-col justify-between overflow-hidden"
            >
              <span className="w-fit rounded-full border border-[#18181B] bg-white/80 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#18181B]">
                Quick Capture
              </span>
              <div>
                <h3 className="font-display text-xl font-bold leading-snug text-[#22252C]">
                  Ketik natural, langsung jadi tugas
                </h3>
                <p className="mt-1.5 text-xs font-medium text-[#22252C]/75">
                  &ldquo;review desain besok jam 3 !tinggi #kerja&rdquo;
                </p>
              </div>
            </BentoCard>

            <BentoCard
              surface="cobalt"
              elevation="hard"
              padding="md"
              className="relative flex min-h-[210px] flex-col justify-between overflow-hidden"
            >
              <FloralDoodle className="absolute -bottom-6 -right-6 opacity-35" color="#C5F16D" />
              <span className="w-fit rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                Prinsip Kami
              </span>
              <div className="relative z-10">
                <p className="font-display text-3xl font-bold text-lime">
                  100% Gratis
                </p>
                <p className="mt-1.5 text-xs font-medium text-white/85">
                  Tanpa paket berbayar, tanpa iklan, datamu milikmu.
                </p>
              </div>
            </BentoCard>

            <BentoCard
              surface="butter"
              elevation="hard"
              padding="md"
              className="relative flex min-h-[210px] flex-col justify-between overflow-hidden"
            >
              <span className="w-fit rounded-full border border-[#18181B] bg-white/80 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#22252C]">
                Hari Ini
              </span>
              <div>
                <h3 className="font-display text-xl font-bold leading-snug text-[#22252C]">
                  Tahu apa yang penting hari ini
                </h3>
                <p className="mt-1.5 text-xs font-medium text-[#22252C]/75">
                  Strip kalender mingguan, tugas terlambat, dan progres harian.
                </p>
              </div>
            </BentoCard>

            <BentoCard
              surface="sage"
              elevation="hard"
              padding="md"
              className="relative flex min-h-[210px] flex-col justify-between overflow-hidden"
            >
              <span className="w-fit rounded-full border border-[#18181B] bg-white/80 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#22252C]">
                Kanban & List
              </span>
              <div>
                <h3 className="font-display text-xl font-bold leading-snug text-[#22252C]">
                  Papan proyek berwarna
                </h3>
                <p className="mt-1.5 text-xs font-medium text-[#22252C]/75">
                  Seret kartu antar kolom dengan mulus di desktop maupun mobile.
                </p>
              </div>
            </BentoCard>
          </div>

          {/* Row 2: Asymmetric 5/7 Split (Image 3 bottom row) */}
          <div className="grid gap-4 lg:grid-cols-12">
            <BentoCard
              surface="lime"
              elevation="hard"
              padding="lg"
              className="flex items-center justify-between gap-4 lg:col-span-5"
            >
              <div className="space-y-2">
                <h3 className="font-display text-2xl font-bold leading-tight text-[#22252C]">
                  Hangat, cepat, dan nyaman dipakai setiap hari
                </h3>
                <p className="text-sm font-medium text-[#22252C]/80">
                  Ekspor seluruh datamu ke JSON atau CSV kapan saja.
                </p>
              </div>
              <CloverBuddy className="h-24 w-24 shrink-0" />
            </BentoCard>

            <div className="flex flex-col justify-between gap-5 rounded-card border-2 border-[#18181B] bg-[#22252C] p-6 text-white shadow-hard lg:col-span-7">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-xl font-semibold">
                  Semua alat inti dalam satu tempat
                </h3>
                <Link href={route('register')} className="shrink-0">
                  <PillButton variant="lime" size="sm">
                    Coba Sekarang
                  </PillButton>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {FLOATING_PILLS.map((pill) => (
                  <span
                    key={pill.label}
                    className={`rounded-full px-4 py-1.5 font-display text-xs font-bold text-[#22252C] ${pill.bg} ${pill.rotate}`}
                  >
                    {pill.label}
                  </span>
                ))}
              </div>
            </div>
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
      </main>

      {/* Clean Unboxed Footer */}
      <footer className="border-t border-line">
        <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <TaskaraLogo />
              <p className="text-sm text-ink-muted">
                Kerja tertata, hidup lebih ringan.
              </p>
            </div>

            <nav aria-label="Tautan footer" className="flex flex-wrap items-center gap-6 text-sm font-medium text-ink-soft">
              <Link href={route('about')} className="transition-colors hover:text-cobalt">
                Tentang
              </Link>
              <Link href={route('privacy')} className="transition-colors hover:text-cobalt">
                Kebijakan Privasi
              </Link>
              <Link href={route('terms')} className="transition-colors hover:text-cobalt">
                Syarat Layanan
              </Link>
            </nav>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-line/70 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} Taskara. Gratis selamanya tanpa iklan.</span>
            <span>Dibuat untuk kerja yang lebih tenang.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
