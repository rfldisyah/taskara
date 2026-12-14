import { Head, Link } from '@inertiajs/react';
import { motion, useReducedMotion } from 'motion/react';
import { CloverBuddy } from '@/Components/illustrations/KaraBuddies';
import { MiniPlayground } from '@/Components/landing/MiniPlayground';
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
          <h1 className="font-display text-4xl font-bold leading-[1.18] tracking-tight text-ink sm:text-5xl md:text-6xl">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              <span>Atur</span>
              <motion.span
                aria-hidden="true"
                animate={reduced ? undefined : { y: [0, -3, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex h-11 -rotate-2 items-center gap-2 rounded-full border-2 border-[#18181B] bg-[#94A3FF] px-4 shadow-hard-sm sm:h-14"
              >
                {/* Cute Kara mini face */}
                <svg viewBox="0 0 36 28" className="h-7 w-9" fill="none">
                  <path d="M7 11 Q11 6 15 11" stroke="#18181B" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M21 11 Q25 6 29 11" stroke="#18181B" strokeWidth="2.8" strokeLinecap="round" />
                  <circle cx="7" cy="17" r="2.5" fill="#F7A8D8" />
                  <circle cx="29" cy="17" r="2.5" fill="#F7A8D8" />
                  <path d="M13 18 Q18 24 23 18" stroke="#18181B" strokeWidth="2.8" strokeLinecap="round" />
                </svg>
              </motion.span>
              <span>harimu,</span>
            </span>
            <br />
            <span className="mt-2 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              <motion.span
                aria-hidden="true"
                animate={reduced ? undefined : { rotate: [2, -2, 2] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex h-11 w-12 items-center justify-center rounded-2xl border-2 border-[#18181B] bg-lime shadow-hard-sm sm:h-14 sm:w-14"
              >
                {/* Crisp task checkmark */}
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#18181B]" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </motion.span>
              <span>kerja</span>
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-16 -rotate-1 items-center rounded-full border-2 border-[#18181B] bg-blush p-1.5 shadow-hard-sm sm:h-14 sm:w-20"
              >
                <motion.span
                  animate={reduced ? undefined : { x: [0, 18, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-7 w-7 rounded-full border-2 border-[#18181B] bg-butter sm:h-9 sm:w-9"
                />
              </span>
              <span>lebih ringan.</span>
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ink-soft md:text-lg">
            Satu tempat tenang untuk mencatat tugas dalam hitungan detik, menata jadwal hari ini, dan menyelesaikan proyek tanpa rasa kewalahan.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={auth.user ? route('dashboard') : route('register')}
              className="inline-flex h-12 -rotate-1 items-center justify-center rounded-full border-2 border-[#18181B] bg-cobalt px-7 font-display text-base font-bold text-white shadow-hard transition-all hover:rotate-0 hover:-translate-y-0.5"
            >
              {auth.user ? 'Buka Aplikasi' : 'Mulai Gratis'}
            </Link>
            {!auth.user ? (
              <Link
                href={route('demo.store')}
                method="post"
                as="button"
                className="inline-flex h-12 rotate-1 cursor-pointer items-center justify-center rounded-tl-3xl rounded-tr-lg rounded-br-3xl rounded-bl-lg border-2 border-[#18181B] bg-lime px-7 font-display text-base font-bold text-[#22252C] shadow-hard transition-all hover:rotate-0 hover:-translate-y-0.5"
              >
                Coba Demo Instan
              </Link>
            ) : null}
            <a
              href="#playground"
              className="inline-flex h-11 -rotate-2 items-center justify-center rounded-2xl border-2 border-dashed border-[#18181B] bg-butter px-6 font-display text-sm font-bold text-[#22252C] shadow-hard-sm transition-all hover:rotate-0 hover:-translate-y-0.5"
            >
              Lihat Playground
            </a>
          </div>
        </motion.section>

        {/* Clean Product Mockup Showcase with Floating Mini-Cards (Image 2 inspired) */}
        <section aria-labelledby="fitur-heading" className="relative mx-auto max-w-5xl py-4">
          <h2 id="fitur-heading" className="sr-only">
            Pratinjau Aplikasi Taskara
          </h2>

          {/* Decorative Circles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-6 top-6 hidden h-28 w-28 rounded-full bg-butter/80 lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 bottom-10 hidden h-16 w-16 rounded-full bg-lime/80 lg:block"
          />

          {/* Main Dashboard Preview Frame */}
          <div className="relative z-10 overflow-hidden rounded-[28px] border-2 border-[#18181B] bg-surface shadow-hard-lg">
            {/* Mockup Window Bar */}
            <div className="flex items-center justify-between border-b border-line bg-canvas px-5 py-3">
              <TaskaraLogo compact />
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-butter px-2.5 py-0.5 text-[11px] font-bold text-[#22252C]">
                  100% Gratis
                </span>
                <span className="rounded-full bg-sage px-2.5 py-0.5 text-[11px] font-bold text-[#22252C]">
                  Tanpa Iklan
                </span>
              </div>
            </div>

            {/* Mockup App Body */}
            <div className="grid bg-canvas md:grid-cols-12">
              {/* Mini Left Sidebar */}
              <div className="hidden border-r border-line bg-surface p-4 md:col-span-3 md:block">
                <p className="font-display text-sm font-bold text-[#22252C]">Space</p>
                <div className="mt-3 rounded-xl border border-line bg-canvas px-3 py-1.5 text-[11px] text-ink-muted">
                  Quick Capture... ⌘K
                </div>
                <div className="mt-4 space-y-2 text-xs">
                  <p className="font-bold text-[#22252C]">Proyek</p>
                  <div className="flex items-center gap-2 font-medium text-ink-soft">
                    <span className="h-2 w-2 rounded-full bg-[#94A3FF]" />
                    <span>Kerja</span>
                  </div>
                  <div className="flex items-center gap-2 font-medium text-ink-soft">
                    <span className="h-2 w-2 rounded-full bg-sage" />
                    <span>Pribadi</span>
                  </div>
                </div>
              </div>

              {/* Mini Main Content */}
              <div className="space-y-4 p-5 md:col-span-9 md:p-6">
                {/* Mini Lime Banner */}
                <div className="flex items-center justify-between gap-4 rounded-2xl border-2 border-[#18181B] bg-lime p-4 shadow-hard-sm">
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold text-[#22252C]/75">
                      Selamat datang kembali
                    </p>
                    <p className="font-display text-lg font-bold text-[#22252C] sm:text-xl">
                      Pengelola tugas harianmu
                    </p>
                    <span className="inline-block rounded-full bg-[#22252C] px-3 py-1 text-[11px] font-bold text-white">
                      + Tugas Baru
                    </span>
                  </div>
                  <CloverBuddy className="h-20 w-20 shrink-0" />
                </div>

                {/* Mini 2-Col Bottom */}
                <div className="grid gap-3 sm:grid-cols-12">
                  <div className="grid grid-cols-2 gap-2.5 sm:col-span-5">
                    <div className="-rotate-1 rounded-2xl border-2 border-[#18181B] bg-blush p-3 shadow-hard-sm">
                      <p className="font-display text-xs font-bold text-[#22252C]">Kerja</p>
                      <p className="mt-1 text-[10px] text-[#22252C]/75">4 tugas</p>
                      <div className="mt-3 h-1.5 rounded-full bg-white/80">
                        <div className="h-full w-3/4 rounded-full bg-[#22252C]" />
                      </div>
                    </div>
                    <div className="rotate-1 rounded-2xl border-2 border-[#18181B] bg-butter p-3 shadow-hard-sm">
                      <p className="font-display text-xs font-bold text-[#22252C]">Pribadi</p>
                      <p className="mt-1 text-[10px] text-[#22252C]/75">3 tugas</p>
                      <div className="mt-3 h-1.5 rounded-full bg-white/80">
                        <div className="h-full w-1/2 rounded-full bg-[#22252C]" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 sm:col-span-7">
                    <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-3 py-2 text-xs font-semibold text-[#22252C]">
                      <span>Review desain halaman utama</span>
                      <span className="rounded-full bg-peach px-2 py-0.5 text-[10px] font-bold">
                        Tinggi
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-sage-edge/30 bg-sage/60 px-3 py-2 text-xs font-semibold text-[#22252C]">
                      <span className="line-through opacity-70">Susun jadwal sprint</span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold">
                        Selesai
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Floating Neo Mini-Cards (Desktop) */}
          <motion.div
            animate={reduced ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-8 top-16 z-20 hidden w-52 -rotate-2 rounded-2xl border-2 border-[#18181B] bg-white p-3.5 shadow-hard lg:block"
          >
            <span className="rounded-full bg-peach px-2 py-0.5 text-[10px] font-bold text-[#22252C]">
              Quick Capture
            </span>
            <p className="mt-1.5 text-xs font-semibold text-[#22252C]">
              rapat besok 15:00 !tinggi #kerja
            </p>
          </motion.div>

          <motion.div
            animate={reduced ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="absolute -bottom-5 left-10 z-20 hidden w-48 rotate-1 rounded-2xl border-2 border-[#18181B] bg-[#EEF0FF] p-3.5 shadow-hard lg:block"
          >
            <p className="text-[11px] font-bold text-cobalt">Kanban & List</p>
            <p className="mt-0.5 text-xs font-medium text-[#22252C]">
              Seret tugas antar kolom dengan mulus
            </p>
          </motion.div>

          <motion.div
            animate={reduced ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            className="absolute -right-6 top-24 z-20 hidden w-48 rotate-2 rounded-2xl border-2 border-[#18181B] bg-white p-3.5 shadow-hard lg:block"
          >
            <p className="text-[11px] font-bold text-[#22252C]">Ekspor Data</p>
            <div className="mt-1.5 flex gap-1.5">
              <span className="rounded-full border border-[#18181B] bg-lime px-2.5 py-0.5 text-[10px] font-bold">
                JSON
              </span>
              <span className="rounded-full border border-[#18181B] bg-butter px-2.5 py-0.5 text-[10px] font-bold">
                CSV
              </span>
            </div>
          </motion.div>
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
