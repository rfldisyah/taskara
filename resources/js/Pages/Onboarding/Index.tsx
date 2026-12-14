import { Head, Link, useForm } from '@inertiajs/react';
import { Sparkles } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { FloralDoodle } from '@/Components/illustrations/KaraBuddies';
import { Input } from '@/Components/ui/Input';
import { PillButton } from '@/Components/ui/PillButton';
import { TaskaraLogo } from '@/Components/ui/TaskaraLogo';
import { cn } from '@/lib/cn';
import type { ProjectTheme } from '@/lib/tokens';

const PURPOSES = [
  {
    id: 'work' as const,
    label: 'Kerja',
    tag: 'Fokus & Target',
    desc: 'Proyek klien, target harian, dan sprint.',
    cardBg: 'bg-[#FEF9C3]',
    badgeBg: 'bg-butter',
  },
  {
    id: 'study' as const,
    label: 'Kuliah',
    tag: 'Jadwal & Tugas',
    desc: 'Jadwal tugas, UTS, dan catatan belajar.',
    cardBg: 'bg-[#FCE7F3]',
    badgeBg: 'bg-blush',
  },
  {
    id: 'personal' as const,
    label: 'Pribadi',
    tag: 'Kebiasaan & Hidup',
    desc: 'Kebiasaan harian, belanja, dan hobi.',
    cardBg: 'bg-[#DCFCE7]',
    badgeBg: 'bg-sage',
  },
];

const ACCENTS: { id: ProjectTheme; label: string; swatch: string; cardBg: string }[] = [
  { id: 'periwinkle', label: 'Cobalt', swatch: 'bg-[#6366F1]', cardBg: 'bg-[#EEF0FF]' },
  { id: 'butter', label: 'Marigold', swatch: 'bg-[#FACC15]', cardBg: 'bg-[#FEF9C3]' },
  { id: 'sage', label: 'Lime', swatch: 'bg-[#A3E635]', cardBg: 'bg-[#ECFCCB]' },
  { id: 'peach', label: 'Coral', swatch: 'bg-[#FB923C]', cardBg: 'bg-[#FFEDD5]' },
  { id: 'sky', label: 'Electric', swatch: 'bg-[#38BDF8]', cardBg: 'bg-[#E0F2FE]' },
];

export default function OnboardingIndex() {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const { data, setData, post, processing, errors } = useForm<{
    purpose: 'work' | 'study' | 'personal' | '';
    accent_color: ProjectTheme;
    first_task: string;
  }>({
    purpose: 'work',
    accent_color: 'periwinkle',
    first_task: '',
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', data.accent_color);
  }, [data.accent_color]);

  const handleFinish = (e?: FormEvent) => {
    e?.preventDefault();
    post(route('onboarding.store'));
  };

  const handleSkipAll = () => {
    post(route('onboarding.store'));
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-4 py-8">
      <Head title="Selamat Datang" />

      <div className="grid w-full max-w-4xl overflow-hidden rounded-[32px] border border-line bg-surface shadow-hard-lg md:grid-cols-12">
        {/* Left Cobalt + Lime Visual Panel (Image 1 inspired) */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-cobalt p-6 text-white md:col-span-5 md:p-8">
          <FloralDoodle className="absolute -right-8 -top-6 opacity-85" color="#94A3FF" />
          <FloralDoodle className="absolute -left-8 bottom-12 opacity-90" color="#C5F16D" />

          <div className="relative z-10">
            <Link href="/" className="inline-block">
              <TaskaraLogo inverted />
            </Link>
          </div>

          <div className="relative z-10 my-8 space-y-5">
            <h2 className="font-display text-3xl font-extrabold leading-tight">
              Atur harimu dengan cara cerdas
            </h2>

            <div className="flex flex-wrap gap-2">
              <span className="-rotate-3 rounded-full bg-butter px-4 py-1.5 font-display text-sm font-extrabold text-[#18181B]">
                target
              </span>
              <span className="rotate-2 rounded-full bg-blush px-4 py-1.5 font-display text-sm font-extrabold text-[#18181B]">
                tugas
              </span>
              <span className="-rotate-2 rounded-full bg-lime px-4 py-1.5 font-display text-sm font-extrabold text-[#18181B]">
                rencana
              </span>
            </div>
          </div>

          <p className="relative z-10 text-xs font-medium text-white/80">
            Langkah {step} dari 3, bisa dilewati kapan saja.
          </p>
        </div>

        {/* Right Interactive Steps */}
        <div className="flex flex-col justify-center p-6 md:col-span-7 md:p-10">
          <div className="mb-6">
            <div className="mb-4 flex items-center gap-2">
              {[1, 2, 3].map((num) => (
                <span
                  key={num}
                  className={cn(
                    'h-2 flex-1 rounded-full transition-colors',
                    num <= step ? 'bg-lime' : 'bg-canvas-sunken',
                  )}
                />
              ))}
            </div>

            <h1 className="font-display text-2xl font-bold text-ink">
              {step === 1
                ? 'Taskara mau kamu pakai untuk apa?'
                : step === 2
                  ? 'Pilih warna favoritmu'
                  : 'Tulis tugas pertamamu'}
            </h1>
          </div>

          {step === 1 ? (
            <div className="space-y-3">
              {PURPOSES.map((item) => {
                const selected = data.purpose === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setData('purpose', item.id)}
                    className={cn(
                      'flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border-2 px-5 py-4 text-left transition-all',
                      selected
                        ? cn('border-[#18181B] shadow-hard-sm', item.cardBg)
                        : 'border-line bg-surface hover:border-[#18181B]/40',
                    )}
                  >
                    <div>
                      <p className="font-display text-xl font-extrabold tracking-tight text-[#18181B]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#18181B]/70">
                        {item.desc}
                      </p>
                    </div>
                    <span
                      className={cn(
                        'shrink-0 rounded-full border border-[#18181B] px-3 py-1 font-display text-[11px] font-bold text-[#18181B]',
                        item.badgeBg,
                      )}
                    >
                      {item.tag}
                    </span>
                  </button>
                );
              })}

              <div className="flex items-center justify-between pt-4">
                <button
                  type="button"
                  onClick={handleSkipAll}
                  disabled={processing}
                  className="cursor-pointer text-sm font-medium text-ink-muted hover:text-ink"
                >
                  Lewati semua
                </button>
                <PillButton variant="lime" onClick={() => setStep(2)}>
                  Lanjut
                </PillButton>
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-5">
              <div className="grid grid-cols-5 gap-2.5">
                {ACCENTS.map((accent) => {
                  const selected = data.accent_color === accent.id;
                  return (
                    <button
                      key={accent.id}
                      type="button"
                      onClick={() => setData('accent_color', accent.id)}
                      className={cn(
                        'flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 p-3 transition-all',
                        selected
                          ? cn('border-[#18181B] shadow-hard-sm -translate-y-0.5', accent.cardBg)
                          : 'border-line bg-surface hover:border-[#18181B]/40',
                      )}
                    >
                      <span
                        className={cn(
                          'h-9 w-9 rounded-full border-2 border-[#18181B]',
                          accent.swatch,
                        )}
                      />
                      <span className="text-[11px] font-bold text-[#18181B]">
                        {accent.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-2">
                <PillButton variant="ghost" size="sm" onClick={() => setStep(1)}>
                  Kembali
                </PillButton>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="cursor-pointer text-sm font-medium text-ink-muted hover:text-ink"
                  >
                    Lewati
                  </button>
                  <PillButton variant="lime" onClick={() => setStep(3)}>
                    Lanjut
                  </PillButton>
                </div>
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <form onSubmit={handleFinish} className="space-y-4">
              <div className="flex items-start gap-2.5 rounded-2xl bg-butter/70 p-3.5 text-xs font-medium text-[#18181B]">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Satu tugas kecil saja sudah cukup untuk memulai hari yang tertata.
                </span>
              </div>

              <Input
                label="Tugas pertamamu hari ini"
                name="first_task"
                value={data.first_task}
                onChange={(e) => setData('first_task', e.target.value)}
                placeholder="Contoh: Rapikan meja kerja 10 menit"
                autoFocus
                error={errors.first_task}
              />

              <div className="flex items-center justify-between pt-2">
                <PillButton variant="ghost" size="sm" onClick={() => setStep(2)}>
                  Kembali
                </PillButton>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleSkipAll}
                    disabled={processing}
                    className="cursor-pointer text-sm font-medium text-ink-muted hover:text-ink"
                  >
                    Lewati
                  </button>
                  <PillButton type="submit" variant="lime" disabled={processing}>
                    {processing ? 'Menyimpan...' : 'Mulai Pakai Taskara'}
                  </PillButton>
                </div>
              </div>
            </form>
          ) : null}
        </div>
      </div>
    </main>
  );
}
