import { Head, useForm, usePage } from '@inertiajs/react';
import { Download, MessageSquareHeart } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { BentoCard } from '@/Components/ui/BentoCard';
import { Input } from '@/Components/ui/Input';
import { Modal } from '@/Components/ui/Modal';
import { PillButton } from '@/Components/ui/PillButton';
import AppLayout from '@/Layouts/AppLayout';
import { cn } from '@/lib/cn';
import type { ProjectTheme, ThemeMode } from '@/lib/tokens';
import type { PageProps } from '@/types';

interface ProfileEditProps {
  mustVerifyEmail: boolean;
  status?: string;
}

const ACCENTS: { id: ProjectTheme; label: string; bg: string }[] = [
  { id: 'periwinkle', label: 'Cobalt', bg: 'bg-[#6366F1]' },
  { id: 'butter', label: 'Marigold', bg: 'bg-[#FACC15]' },
  { id: 'sage', label: 'Lime', bg: 'bg-[#A3E635]' },
  { id: 'peach', label: 'Coral', bg: 'bg-[#FB923C]' },
  { id: 'sky', label: 'Electric', bg: 'bg-[#38BDF8]' },
];

export default function Edit({ status }: ProfileEditProps) {
  const { auth } = usePage<PageProps>().props;
  const [confirmDelete, setConfirmDelete] = useState(false);

  const profileForm = useForm({
    name: auth.user.name,
    email: auth.user.email,
    timezone: auth.user.timezone || 'Asia/Jakarta',
    week_starts_on: auth.user.week_starts_on ?? 1,
    accent_color: auth.user.accent_color || 'periwinkle',
    theme: auth.user.theme || 'light',
    kara_enabled: auth.user.kara_enabled ?? true,
  });

  const passwordForm = useForm({
    current_password: '',
    password: '',
    password_confirmation: '',
  });

  const feedbackForm = useForm({
    category: 'idea',
    message: '',
  });

  const deleteForm = useForm({
    password: '',
  });

  const applyVisualSettings = (accent: ProjectTheme, theme: ThemeMode) => {
    document.documentElement.setAttribute('data-accent', accent);
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else if (
      theme === 'system' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  };

  const submitProfile = (e: FormEvent) => {
    e.preventDefault();
    profileForm.patch(route('profile.update'), {
      preserveScroll: true,
      onSuccess: () => {
        applyVisualSettings(profileForm.data.accent_color, profileForm.data.theme);
      },
    });
  };

  const submitPassword = (e: FormEvent) => {
    e.preventDefault();
    passwordForm.put(route('password.update'), {
      preserveScroll: true,
      onSuccess: () => passwordForm.reset(),
    });
  };

  const submitFeedback = (e: FormEvent) => {
    e.preventDefault();
    feedbackForm.post(route('feedback.store'), {
      preserveScroll: true,
      onSuccess: () => feedbackForm.reset('message'),
    });
  };

  const submitDelete = (e: FormEvent) => {
    e.preventDefault();
    deleteForm.delete(route('profile.destroy'), {
      preserveScroll: true,
      onSuccess: () => setConfirmDelete(false),
    });
  };

  return (
    <AppLayout>
      <Head title="Pengaturan" />

      <div className="mx-auto max-w-2xl space-y-6">
        <header>
          <h1 className="font-display text-2xl font-bold text-ink md:text-3xl">
            Pengaturan
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Sesuaikan profil, tampilan, zona waktu, dan kelola datamu.
          </p>
        </header>

        <BentoCard elevation="hard">
          <h2 className="font-display text-xl font-bold text-ink">Profil & Preferensi</h2>
          {status === 'profile-updated' ? (
            <p className="mt-2 text-sm font-medium text-brand-ink">
              Pengaturan berhasil disimpan.
            </p>
          ) : null}

          <form onSubmit={submitProfile} className="mt-4 space-y-4">
            <Input
              label="Nama"
              name="name"
              value={profileForm.data.name}
              onChange={(e) => profileForm.setData('name', e.target.value)}
              error={profileForm.errors.name}
            />
            <Input
              label="Email"
              type="email"
              name="email"
              value={profileForm.data.email}
              onChange={(e) => profileForm.setData('email', e.target.value)}
              error={profileForm.errors.email}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="timezone" className="block text-sm font-semibold text-ink">
                  Zona Waktu
                </label>
                <select
                  id="timezone"
                  value={profileForm.data.timezone}
                  onChange={(e) => profileForm.setData('timezone', e.target.value)}
                  className="w-full rounded-[14px] border-2 border-line bg-surface px-3 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="Asia/Jakarta">WIB (Asia/Jakarta)</option>
                  <option value="Asia/Makassar">WITA (Asia/Makassar)</option>
                  <option value="Asia/Jayapura">WIT (Asia/Jayapura)</option>
                  <option value="UTC">UTC</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="week_starts_on" className="block text-sm font-semibold text-ink">
                  Awal Minggu
                </label>
                <select
                  id="week_starts_on"
                  value={profileForm.data.week_starts_on}
                  onChange={(e) =>
                    profileForm.setData('week_starts_on', Number(e.target.value))
                  }
                  className="w-full rounded-[14px] border-2 border-line bg-surface px-3 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value={1}>Senin</option>
                  <option value={0}>Minggu</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <span className="block text-sm font-semibold text-ink">Warna Aksen</span>
              <div className="grid grid-cols-5 gap-2">
                {ACCENTS.map((accent) => (
                  <button
                    key={accent.id}
                    type="button"
                    onClick={() => profileForm.setData('accent_color', accent.id)}
                    className={cn(
                      'flex cursor-pointer flex-col items-center gap-1 rounded-xl border-2 p-2',
                      profileForm.data.accent_color === accent.id
                        ? 'border-ink bg-canvas-sunken shadow-hard-sm'
                        : 'border-line bg-surface',
                    )}
                  >
                    <span className={cn('h-6 w-6 rounded-full border border-ink', accent.bg)} />
                    <span className="text-[11px] font-semibold text-ink">{accent.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="theme_mode" className="block text-sm font-semibold text-ink">
                Tema Tampilan
              </label>
              <select
                id="theme_mode"
                value={profileForm.data.theme}
                onChange={(e) => profileForm.setData('theme', e.target.value as ThemeMode)}
                className="w-full rounded-[14px] border-2 border-line bg-surface px-3 py-2.5 text-sm text-ink focus:border-ink focus:outline-none"
              >
                <option value="light">Terang (Warm Cream)</option>
                <option value="dark">Gelap</option>
                <option value="system">Ikuti Sistem</option>
              </select>
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-ink">
              <input
                type="checkbox"
                checked={profileForm.data.kara_enabled}
                onChange={(e) => profileForm.setData('kara_enabled', e.target.checked)}
                className="h-4 w-4 rounded border-2 border-ink"
              />
              Tampilkan Kara, maskot pendamping
            </label>

            <PillButton type="submit" disabled={profileForm.processing}>
              Simpan Pengaturan
            </PillButton>
          </form>
        </BentoCard>

        <BentoCard elevation="hard">
          <h2 className="font-display text-xl font-bold text-ink">Ekspor Data</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Unduh seluruh proyek dan tugasmu kapan saja dalam format JSON atau CSV.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={route('export.download', { format: 'json' })}>
              <PillButton variant="secondary" size="sm">
                <Download className="h-4 w-4" />
                Ekspor JSON
              </PillButton>
            </a>
            <a href={route('export.download', { format: 'csv' })}>
              <PillButton variant="secondary" size="sm">
                <Download className="h-4 w-4" />
                Ekspor CSV
              </PillButton>
            </a>
          </div>
        </BentoCard>

        <BentoCard elevation="hard">
          <div className="flex items-center gap-2">
            <MessageSquareHeart className="h-5 w-5 text-brand-strong" />
            <h2 className="font-display text-xl font-bold text-ink">Kirim Masukan</h2>
          </div>
          {status === 'feedback-sent' ? (
            <p className="mt-2 text-sm font-medium text-brand-ink">
              Terima kasih! Masukanmu sudah kami terima.
            </p>
          ) : null}
          <form onSubmit={submitFeedback} className="mt-4 space-y-3">
            <select
              value={feedbackForm.data.category}
              onChange={(e) => feedbackForm.setData('category', e.target.value)}
              aria-label="Kategori masukan"
              className="w-full rounded-[14px] border-2 border-line bg-surface px-3 py-2 text-sm font-medium text-ink focus:border-ink focus:outline-none"
            >
              <option value="idea">Ide Fitur</option>
              <option value="bug">Laporan Bug</option>
              <option value="other">Lainnya</option>
            </select>
            <textarea
              rows={3}
              value={feedbackForm.data.message}
              onChange={(e) => feedbackForm.setData('message', e.target.value)}
              placeholder="Ceritakan saran atau kendala yang kamu temui..."
              required
              className="w-full rounded-[14px] border-2 border-line bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
            {feedbackForm.errors.message ? (
              <p className="text-xs font-medium text-[#B3261E]">
                {feedbackForm.errors.message}
              </p>
            ) : null}
            <PillButton type="submit" size="sm" disabled={feedbackForm.processing}>
              Kirim Masukan
            </PillButton>
          </form>
        </BentoCard>

        <BentoCard elevation="hard">
          <h2 className="font-display text-xl font-bold text-ink">Ubah Kata Sandi</h2>
          <form onSubmit={submitPassword} className="mt-4 space-y-4">
            <Input
              label="Kata Sandi Saat Ini"
              type="password"
              name="current_password"
              value={passwordForm.data.current_password}
              onChange={(e) => passwordForm.setData('current_password', e.target.value)}
              error={passwordForm.errors.current_password}
            />
            <Input
              label="Kata Sandi Baru"
              type="password"
              name="password"
              value={passwordForm.data.password}
              onChange={(e) => passwordForm.setData('password', e.target.value)}
              error={passwordForm.errors.password}
            />
            <Input
              label="Konfirmasi Kata Sandi Baru"
              type="password"
              name="password_confirmation"
              value={passwordForm.data.password_confirmation}
              onChange={(e) => passwordForm.setData('password_confirmation', e.target.value)}
              error={passwordForm.errors.password_confirmation}
            />
            <PillButton type="submit" disabled={passwordForm.processing}>
              Perbarui Kata Sandi
            </PillButton>
          </form>
        </BentoCard>

        <BentoCard surface="default" elevation="hard">
          <h2 className="font-display text-xl font-bold text-ink">Hapus Akun</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Menghapus akun akan menonaktifkan akses dan menjadwalkan penghapusan data permanen.
          </p>
          <div className="mt-4">
            <PillButton variant="danger" onClick={() => setConfirmDelete(true)}>
              Hapus Akun
            </PillButton>
          </div>
        </BentoCard>
      </div>

      <Modal
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        title="Konfirmasi Hapus Akun"
      >
        <form onSubmit={submitDelete} className="space-y-4">
          <p className="text-sm text-ink-soft">
            Masukkan kata sandimu untuk mengonfirmasi penghapusan akun.
          </p>
          <Input
            label="Kata Sandi"
            type="password"
            name="password"
            value={deleteForm.data.password}
            onChange={(e) => deleteForm.setData('password', e.target.value)}
            error={deleteForm.errors.password}
          />
          <div className="flex justify-end gap-3">
            <PillButton variant="secondary" onClick={() => setConfirmDelete(false)}>
              Batal
            </PillButton>
            <PillButton type="submit" variant="danger" disabled={deleteForm.processing}>
              Ya, Hapus Akun
            </PillButton>
          </div>
        </form>
      </Modal>
    </AppLayout>
  );
}
