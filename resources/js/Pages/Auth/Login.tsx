import { Head, Link, useForm } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import { SocialAuthButtons } from '@/Components/auth/SocialAuthButtons';
import { MoimoiSquad } from '@/Components/illustrations/KaraBuddies';
import { BentoCard } from '@/Components/ui/BentoCard';
import { Input } from '@/Components/ui/Input';
import { PillButton } from '@/Components/ui/PillButton';
import { TaskaraLogo } from '@/Components/ui/TaskaraLogo';

interface LoginProps {
  status?: string;
  canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
  const [showEmailForm, setShowEmailForm] = useState(true);

  const { data, setData, post, processing, errors, reset } = useForm({
    email: '',
    password: '',
    remember: false,
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    post(route('login'), {
      onFinish: () => reset('password'),
    });
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-8">
      <Head title="Masuk" />

      <div className="w-full max-w-md space-y-5">
        <div className="text-center">
          <Link href="/" className="inline-block">
            <TaskaraLogo className="text-4xl" />
          </Link>
        </div>

        <BentoCard surface="default" elevation="hardLg" padding="md" className="space-y-5">
          <MoimoiSquad />

          <div className="text-center">
            <h1 className="font-display text-2xl font-bold text-ink">
              Masuk untuk mulai
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              Kerja tertata, hidup lebih ringan.
            </p>
          </div>

          {status ? (
            <div className="rounded-2xl border border-brand-strong/30 bg-brand-tint px-4 py-3 text-sm font-medium text-brand-ink">
              {status}
            </div>
          ) : null}

          <SocialAuthButtons />

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-line" />
            <button
              type="button"
              onClick={() => setShowEmailForm((v) => !v)}
              className="mx-3 cursor-pointer text-xs font-semibold uppercase tracking-wider text-ink-muted hover:text-ink"
            >
              atau dengan email
            </button>
            <div className="flex-grow border-t border-line" />
          </div>

          {showEmailForm ? (
            <form onSubmit={submit} className="space-y-3.5">
              <Input
                label="Email"
                type="email"
                name="email"
                value={data.email}
                autoComplete="username"
                placeholder="nama@email.com"
                onChange={(e) => setData('email', e.target.value)}
                error={errors.email}
              />

              <Input
                label="Kata Sandi"
                type="password"
                name="password"
                value={data.password}
                autoComplete="current-password"
                placeholder="••••••••"
                onChange={(e) => setData('password', e.target.value)}
                error={errors.password}
              />

              <div className="flex items-center justify-between pt-1">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-soft">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={data.remember}
                    onChange={(e) => setData('remember', e.target.checked)}
                    className="h-4 w-4 rounded border border-line accent-cobalt"
                  />
                  Ingat saya
                </label>

                {canResetPassword ? (
                  <Link
                    href={route('password.request')}
                    className="text-sm font-medium text-brand-strong hover:underline"
                  >
                    Lupa kata sandi?
                  </Link>
                ) : null}
              </div>

              <PillButton type="submit" className="w-full" disabled={processing}>
                {processing ? 'Memproses...' : 'Masuk dengan Email'}
              </PillButton>
            </form>
          ) : null}

          <div className="space-y-3 border-t border-line pt-4 text-center">
            <Link href={route('demo.store')} method="post" as="button" className="w-full">
              <PillButton variant="lime" className="w-full">
                Coba Demo Instan (Tanpa Daftar)
              </PillButton>
            </Link>
            <p className="text-sm text-ink-muted">
              Belum punya akun?{' '}
              <Link
                href={route('register')}
                className="font-semibold text-brand-strong hover:underline"
              >
                Daftar gratis
              </Link>
            </p>
          </div>
        </BentoCard>
      </div>
    </div>
  );
}
