import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { SocialAuthButtons } from '@/Components/auth/SocialAuthButtons';
import { MoimoiSquad } from '@/Components/illustrations/KaraBuddies';
import { BentoCard } from '@/Components/ui/BentoCard';
import { Input } from '@/Components/ui/Input';
import { PillButton } from '@/Components/ui/PillButton';
import { TaskaraLogo } from '@/Components/ui/TaskaraLogo';

export default function Register() {
  const { data, setData, post, processing, errors, reset } = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    post(route('register'), {
      onFinish: () => reset('password', 'password_confirmation'),
    });
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-8">
      <Head title="Daftar" />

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
              Buat Akun Gratis
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              Gratis selamanya, tanpa iklan. Datamu milikmu.
            </p>
          </div>

          <SocialAuthButtons />

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-line" />
            <span className="mx-3 text-xs font-semibold uppercase tracking-wider text-ink-muted">
              atau daftar dengan email
            </span>
            <div className="flex-grow border-t border-line" />
          </div>

          <form onSubmit={submit} className="space-y-3.5">
            <Input
              label="Nama"
              type="text"
              name="name"
              value={data.name}
              autoComplete="name"
              placeholder="Refaldi"
              required
              onChange={(e) => setData('name', e.target.value)}
              error={errors.name}
            />

            <Input
              label="Email"
              type="email"
              name="email"
              value={data.email}
              autoComplete="username"
              placeholder="nama@email.com"
              required
              onChange={(e) => setData('email', e.target.value)}
              error={errors.email}
            />

            <Input
              label="Kata Sandi"
              type="password"
              name="password"
              value={data.password}
              autoComplete="new-password"
              placeholder="Minimal 8 karakter"
              required
              onChange={(e) => setData('password', e.target.value)}
              error={errors.password}
            />

            <Input
              label="Konfirmasi Kata Sandi"
              type="password"
              name="password_confirmation"
              value={data.password_confirmation}
              autoComplete="new-password"
              placeholder="Ulangi kata sandi"
              required
              onChange={(e) => setData('password_confirmation', e.target.value)}
              error={errors.password_confirmation}
            />

            <PillButton type="submit" className="mt-2 w-full" disabled={processing}>
              {processing ? 'Mendaftar...' : 'Mulai Gratis'}
            </PillButton>
          </form>

          <p className="border-t border-line pt-4 text-center text-sm text-ink-muted">
            Sudah punya akun?{' '}
            <Link
              href={route('login')}
              className="font-semibold text-brand-strong hover:underline"
            >
              Masuk di sini
            </Link>
          </p>
        </BentoCard>
      </div>
    </div>
  );
}
