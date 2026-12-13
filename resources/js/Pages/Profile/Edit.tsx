import { Head, useForm, usePage } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import { BentoCard } from '@/Components/ui/BentoCard';
import { Input } from '@/Components/ui/Input';
import { Modal } from '@/Components/ui/Modal';
import { PillButton } from '@/Components/ui/PillButton';
import AppLayout from '@/Layouts/AppLayout';
import type { PageProps } from '@/types';

interface ProfileEditProps {
  mustVerifyEmail: boolean;
  status?: string;
}

export default function Edit({ status }: ProfileEditProps) {
  const { auth } = usePage<PageProps>().props;
  const [confirmDelete, setConfirmDelete] = useState(false);

  const profileForm = useForm({
    name: auth.user.name,
    email: auth.user.email,
  });

  const passwordForm = useForm({
    current_password: '',
    password: '',
    password_confirmation: '',
  });

  const deleteForm = useForm({
    password: '',
  });

  const submitProfile = (e: FormEvent) => {
    e.preventDefault();
    profileForm.patch(route('profile.update'));
  };

  const submitPassword = (e: FormEvent) => {
    e.preventDefault();
    passwordForm.put(route('password.update'), {
      preserveScroll: true,
      onSuccess: () => passwordForm.reset(),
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
      <Head title="Pengaturan Profil" />

      <div className="mx-auto max-w-2xl space-y-6">
        <header>
          <h1 className="font-display text-2xl font-bold text-ink md:text-3xl">
            Pengaturan Akun
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Kelola profil, kata sandi, dan keamanan akunmu.
          </p>
        </header>

        <BentoCard elevation="hard">
          <h2 className="font-display text-xl font-bold text-ink">Informasi Profil</h2>
          {status === 'profile-updated' ? (
            <p className="mt-2 text-sm font-medium text-brand-ink">Profil berhasil diperbarui.</p>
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
            <PillButton type="submit" disabled={profileForm.processing}>
              Simpan Perubahan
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
