import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import type { FormEvent } from 'react';
import { KaraRegisterScene } from '@/Components/illustrations/KaraBuddies';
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
    <main className="flex min-h-screen items-center justify-center bg-canvas px-4 py-8">
      <Head title="Daftar" />

      <div className="grid w-full max-w-4xl overflow-hidden rounded-[32px] border-2 border-[#18181B] bg-surface shadow-hard-lg md:grid-cols-12">
        {/* Left Panel: Bright Lime Register Cartoon Scene */}
        <div className="flex flex-col justify-between bg-lime p-6 text-[#22252C] md:col-span-6 md:p-8">
          <Link href="/" className="inline-block w-fit">
            <TaskaraLogo />
          </Link>

          <KaraRegisterScene className="min-h-[260px]" />

          <div className="space-y-1">
            <p className="font-display text-xl font-bold text-[#22252C]">
              Gratis selamanya, tanpa iklan.
            </p>
            <p className="text-sm text-[#22252C]/80">
              Mulai catat tugas dalam hitungan detik dan atur harimu lebih tenang.
            </p>
          </div>
        </div>

        {/* Right Panel: Manual Registration Form */}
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
              Buat Akun Baru
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              Isi data singkat di bawah untuk mulai memakai Taskara.
            </p>
          </div>

          <form onSubmit={submit} className="space-y-3.5">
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

            <PillButton type="submit" className="mt-2 w-full" disabled={processing}>
              {processing ? 'Mendaftar...' : 'Mulai Gratis'}
            </PillButton>
          </form>

          <p className="mt-6 border-t border-line pt-4 text-center text-sm text-ink-muted">
            Sudah punya akun?{' '}
            <Link
              href={route('login')}
              className="font-semibold text-brand-strong hover:underline"
            >
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
