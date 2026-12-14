import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import type { FormEvent } from 'react';
import { KaraAuthScene } from '@/Components/illustrations/KaraBuddies';
import { Input } from '@/Components/ui/Input';
import { PillButton } from '@/Components/ui/PillButton';
import { TaskaraLogo } from '@/Components/ui/TaskaraLogo';

interface LoginProps {
  status?: string;
  canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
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
    <main className="flex min-h-screen items-center justify-center bg-canvas px-4 py-8">
      <Head title="Masuk" />

      <div className="grid w-full max-w-4xl overflow-hidden rounded-[32px] border-2 border-[#18181B] bg-surface shadow-hard-lg md:grid-cols-12">
        {/* Left Panel: Full-Bleed Cobalt Cartoon Scene */}
        <div className="flex flex-col justify-between bg-cobalt p-6 text-white md:col-span-6 md:p-8">
          <Link href="/" className="inline-block w-fit">
            <TaskaraLogo inverted />
          </Link>

          <KaraAuthScene className="min-h-[260px]" greeting="Selamat datang!" />

          <div className="space-y-1">
            <p className="font-display text-xl font-bold text-white">
              Kerja tertata, hidup lebih ringan.
            </p>
            <p className="text-sm text-white/80">
              Masuk untuk melanjutkan jadwal dan proyekmu hari ini.
            </p>
          </div>
        </div>

        {/* Right Panel: Manual Sign In Form */}
        <div className="flex flex-col justify-center p-6 md:col-span-6 md:p-10">
          <div className="mb-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted transition-colors hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke beranda
            </Link>
          </div>

          <div className="mb-6">
            <h1 className="font-display text-2xl font-bold text-ink">
              Masuk ke Taskara
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              Masukkan email dan kata sandi akunmu.
            </p>
          </div>

          {status ? (
            <div className="mb-4 rounded-2xl border border-brand-strong/30 bg-brand-tint px-4 py-3 text-sm font-medium text-brand-ink">
              {status}
            </div>
          ) : null}

          <form onSubmit={submit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              name="email"
              value={data.email}
              autoComplete="username"
              autoFocus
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
              {processing ? 'Memproses...' : 'Masuk'}
            </PillButton>
          </form>

          <div className="mt-6 space-y-3 border-t border-line pt-5 text-center">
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
        </div>
      </div>
    </main>
  );
}
