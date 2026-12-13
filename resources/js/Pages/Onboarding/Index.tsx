import { Head, useForm } from '@inertiajs/react';
import { Briefcase, GraduationCap, Heart, Sparkles } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { Input } from '@/Components/ui/Input';
import { PillButton } from '@/Components/ui/PillButton';
import GuestLayout from '@/Layouts/GuestLayout';
import { cn } from '@/lib/cn';
import type { ProjectTheme } from '@/lib/tokens';

const PURPOSES = [
  {
    id: 'work' as const,
    label: 'Kerja',
    desc: 'Proyek klien, target harian, dan sprint.',
    icon: Briefcase,
  },
  {
    id: 'study' as const,
    label: 'Kuliah',
    desc: 'Jadwal tugas, UTS, dan catatan belajar.',
    icon: GraduationCap,
  },
  {
    id: 'personal' as const,
    label: 'Pribadi',
    desc: 'Kebiasaan harian, belanja, dan hobi.',
    icon: Heart,
  },
];

const ACCENTS: { id: ProjectTheme; label: string; swatch: string }[] = [
  { id: 'periwinkle', label: 'Periwinkle', swatch: 'bg-[#A5B4FC]' },
  { id: 'butter', label: 'Butter', swatch: 'bg-[#FDE68A]' },
  { id: 'sage', label: 'Sage', swatch: 'bg-[#A7F3D0]' },
  { id: 'peach', label: 'Peach', swatch: 'bg-[#FED7AA]' },
  { id: 'sky', label: 'Sky', swatch: 'bg-[#BAE6FD]' },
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
    <GuestLayout
      title={
        step === 1
          ? 'Taskara mau kamu pakai untuk apa?'
          : step === 2
            ? 'Pilih warna favoritmu'
            : 'Tulis tugas pertamamu'
      }
      subtitle={`Langkah ${step} dari 3 — bisa dilewati kapan saja`}
    >
      <Head title="Selamat Datang" />

      {/* Progress dots */}
      <div className="mb-6 flex items-center gap-2">
        {[1, 2, 3].map((num) => (
          <span
            key={num}
            className={cn(
              'h-2 flex-1 rounded-full border border-ink transition-colors',
              num <= step ? 'bg-brand' : 'bg-canvas-sunken',
            )}
          />
        ))}
      </div>

      {step === 1 ? (
        <div className="space-y-3">
          {PURPOSES.map((item) => {
            const Icon = item.icon;
            const selected = data.purpose === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setData('purpose', item.id)}
                className={cn(
                  'flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border-2 p-4 text-left transition-all',
                  selected
                    ? 'border-ink bg-brand-tint shadow-hard-sm'
                    : 'border-line bg-surface hover:border-ink/60',
                )}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-brand">
                  <Icon className="h-5 w-5 text-ink" />
                </span>
                <div>
                  <p className="font-display text-base font-bold text-ink">
                    {item.label}
                  </p>
                  <p className="text-xs text-ink-muted">{item.desc}</p>
                </div>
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
            <PillButton onClick={() => setStep(2)}>Lanjut</PillButton>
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
                    'flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border-2 p-2.5 transition-all',
                    selected
                      ? 'border-ink bg-canvas-sunken shadow-hard-sm'
                      : 'border-line bg-surface hover:border-ink/50',
                  )}
                >
                  <span
                    className={cn(
                      'h-8 w-8 rounded-full border-2 border-ink',
                      accent.swatch,
                    )}
                  />
                  <span className="text-[11px] font-semibold text-ink">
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
              <PillButton onClick={() => setStep(3)}>Lanjut</PillButton>
            </div>
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <form onSubmit={handleFinish} className="space-y-4">
          <div className="flex items-start gap-2.5 rounded-2xl border-2 border-ink bg-butter/60 p-3 text-xs text-ink">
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
              <PillButton type="submit" disabled={processing}>
                {processing ? 'Menyimpan...' : 'Mulai Pakai Taskara'}
              </PillButton>
            </div>
          </div>
        </form>
      ) : null}
    </GuestLayout>
  );
}
