import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Input } from '@/Components/ui/Input';
import { PillButton } from '@/Components/ui/PillButton';
import GuestLayout from '@/Layouts/GuestLayout';

interface ResetPasswordProps {
  token: string;
  email: string;
}

export default function ResetPassword({ token, email }: ResetPasswordProps) {
  const { data, setData, post, processing, errors, reset } = useForm({
    token,
    email,
    password: '',
    password_confirmation: '',
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    post(route('password.store'), {
      onFinish: () => reset('password', 'password_confirmation'),
    });
  };

  return (
    <GuestLayout title="Buat Kata Sandi Baru">
      <Head title="Reset Kata Sandi" />

      <form onSubmit={submit} className="space-y-4">
        <Input
          label="Email"
          type="email"
          name="email"
          value={data.email}
          autoComplete="username"
          onChange={(e) => setData('email', e.target.value)}
          error={errors.email}
        />

        <Input
          label="Kata Sandi Baru"
          type="password"
          name="password"
          value={data.password}
          autoComplete="new-password"
          autoFocus
          onChange={(e) => setData('password', e.target.value)}
          error={errors.password}
        />

        <Input
          label="Konfirmasi Kata Sandi"
          type="password"
          name="password_confirmation"
          value={data.password_confirmation}
          autoComplete="new-password"
          onChange={(e) => setData('password_confirmation', e.target.value)}
          error={errors.password_confirmation}
        />

        <PillButton type="submit" className="w-full" disabled={processing}>
          {processing ? 'Menyimpan...' : 'Simpan Kata Sandi'}
        </PillButton>
      </form>
    </GuestLayout>
  );
}
