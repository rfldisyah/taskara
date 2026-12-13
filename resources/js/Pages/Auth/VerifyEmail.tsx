import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { PillButton } from '@/Components/ui/PillButton';
import GuestLayout from '@/Layouts/GuestLayout';

interface VerifyEmailProps {
  status?: string;
}

export default function VerifyEmail({ status }: VerifyEmailProps) {
  const { post, processing } = useForm({});

  const submit = (e: FormEvent) => {
    e.preventDefault();
    post(route('verification.send'));
  };

  return (
    <GuestLayout
      title="Verifikasi Email"
      subtitle="Terima kasih telah mendaftar! Silakan klik tautan verifikasi yang kami kirim ke emailmu."
    >
      <Head title="Verifikasi Email" />

      {status === 'verification-link-sent' ? (
        <div className="mb-4 rounded-2xl border-2 border-ink bg-brand-tint px-4 py-3 text-sm font-medium text-brand-ink">
          Tautan verifikasi baru telah dikirim ke alamat emailmu.
        </div>
      ) : null}

      <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <PillButton type="submit" disabled={processing}>
          {processing ? 'Mengirim...' : 'Kirim Ulang Email'}
        </PillButton>

        <Link
          href={route('logout')}
          method="post"
          as="button"
          className="cursor-pointer text-sm font-medium text-ink-muted hover:text-ink hover:underline"
        >
          Keluar
        </Link>
      </form>
    </GuestLayout>
  );
}
