import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Input } from '@/Components/ui/Input';
import { PillButton } from '@/Components/ui/PillButton';
import GuestLayout from '@/Layouts/GuestLayout';

interface ForgotPasswordProps {
  status?: string;
}

export default function ForgotPassword({ status }: ForgotPasswordProps) {
  const { data, setData, post, processing, errors } = useForm({
    email: '',
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    post(route('password.email'));
  };

  return (
    <GuestLayout
      title="Lupa Kata Sandi?"
      subtitle="Masukkan emailmu dan kami akan kirimkan tautan untuk membuat kata sandi baru."
    >
      <Head title="Lupa Kata Sandi" />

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
          autoFocus
          placeholder="nama@email.com"
          onChange={(e) => setData('email', e.target.value)}
          error={errors.email}
        />

        <PillButton type="submit" className="w-full" disabled={processing}>
          {processing ? 'Mengirim...' : 'Kirim Tautan Reset'}
        </PillButton>
      </form>

      <p className="mt-6 text-center text-sm text-ink-muted">
        <Link href={route('login')} className="font-semibold text-brand-ink hover:underline">
          Kembali ke halaman masuk
        </Link>
      </p>
    </GuestLayout>
  );
}
