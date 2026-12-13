import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Input } from '@/Components/ui/Input';
import { PillButton } from '@/Components/ui/PillButton';
import GuestLayout from '@/Layouts/GuestLayout';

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
    <GuestLayout
      title="Buat Akun Gratis"
      subtitle="Gratis selamanya, tanpa iklan. Datamu milikmu."
    >
      <Head title="Daftar" />

      <form onSubmit={submit} className="space-y-4">
        <Input
          label="Nama"
          type="text"
          name="name"
          value={data.name}
          autoComplete="name"
          autoFocus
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

        <PillButton
          type="submit"
          className="mt-2 w-full"
          disabled={processing}
        >
          {processing ? 'Mendaftar...' : 'Mulai Gratis'}
        </PillButton>
      </form>

      <p className="mt-6 text-center text-sm text-ink-muted">
        Sudah punya akun?{' '}
        <Link
          href={route('login')}
          className="font-semibold text-brand-ink hover:underline"
        >
          Masuk di sini
        </Link>
      </p>
    </GuestLayout>
  );
}
