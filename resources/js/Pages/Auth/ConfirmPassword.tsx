import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Input } from '@/Components/ui/Input';
import { PillButton } from '@/Components/ui/PillButton';
import GuestLayout from '@/Layouts/GuestLayout';

export default function ConfirmPassword() {
  const { data, setData, post, processing, errors, reset } = useForm({
    password: '',
  });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    post(route('password.confirm'), {
      onFinish: () => reset('password'),
    });
  };

  return (
    <GuestLayout
      title="Konfirmasi Kata Sandi"
      subtitle="Ini area sensitif. Masukkan kata sandimu sebelum melanjutkan."
    >
      <Head title="Konfirmasi Kata Sandi" />

      <form onSubmit={submit} className="space-y-4">
        <Input
          label="Kata Sandi"
          type="password"
          name="password"
          value={data.password}
          autoFocus
          onChange={(e) => setData('password', e.target.value)}
          error={errors.password}
        />

        <PillButton type="submit" className="w-full" disabled={processing}>
          {processing ? 'Memeriksa...' : 'Konfirmasi'}
        </PillButton>
      </form>
    </GuestLayout>
  );
}
