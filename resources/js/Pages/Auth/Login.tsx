import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Input } from '@/Components/ui/Input';
import { PillButton } from '@/Components/ui/PillButton';
import GuestLayout from '@/Layouts/GuestLayout';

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
    <GuestLayout
      title="Masuk ke Taskara"
      subtitle="Lanjutkan harimu dengan kerja yang lebih tertata."
    >
      <Head title="Masuk" />

      {status ? (
        <div className="mb-4 rounded-2xl border-2 border-ink bg-brand-tint px-4 py-3 text-sm font-medium text-brand-ink">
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
              className="h-4 w-4 rounded border-2 border-ink accent-brand-strong"
            />
            Ingat saya
          </label>

          {canResetPassword ? (
            <Link
              href={route('password.request')}
              className="text-sm font-medium text-brand-ink hover:underline"
            >
              Lupa kata sandi?
            </Link>
          ) : null}
        </div>

        <PillButton
          type="submit"
          className="mt-2 w-full"
          disabled={processing}
        >
          {processing ? 'Memproses...' : 'Masuk'}
        </PillButton>
      </form>

      <div className="mt-6 space-y-3 border-t-2 border-line pt-5 text-center">
        <Link href={route('demo.store')} method="post" as="button" className="w-full">
          <PillButton variant="secondary" className="w-full">
            Coba Demo Instan (Tanpa Daftar)
          </PillButton>
        </Link>
        <p className="text-sm text-ink-muted">
          Belum punya akun?{' '}
          <Link
            href={route('register')}
            className="font-semibold text-brand-ink hover:underline"
          >
            Daftar gratis
          </Link>
        </p>
      </div>
    </GuestLayout>
  );
}
