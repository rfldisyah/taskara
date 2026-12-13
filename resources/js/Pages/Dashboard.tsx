import { Head, usePage } from '@inertiajs/react';
import { BentoCard } from '@/Components/ui/BentoCard';
import AppLayout from '@/Layouts/AppLayout';
import type { PageProps } from '@/types';

export default function Dashboard() {
  const { auth } = usePage<PageProps>().props;

  return (
    <AppLayout>
      <Head title="Hari Ini" />

      <div className="space-y-6">
        <header>
          <h1 className="font-display text-2xl font-bold text-ink md:text-3xl">
            Halo, {auth.user.name}!
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Ruang kerjamu sudah terhubung ke database dan siap dibangun fitur demi fitur.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          <BentoCard surface="mint" elevation="hard">
            <h2 className="font-display text-lg font-bold text-ink">
              Fondasi Taskara Aktif
            </h2>
            <p className="mt-1 text-sm text-ink-soft">
              Laravel 13, MySQL, React 19, TypeScript strict, dan Tailwind v4 Warm Tactile Minimalism sudah terpasang.
            </p>
          </BentoCard>

          <BentoCard surface="default" elevation="hard">
            <h2 className="font-display text-lg font-bold text-ink">
              Langkah Berikutnya
            </h2>
            <p className="mt-1 text-sm text-ink-soft">
              Kita siap melanjutkan ke Landing Page, Onboarding, halaman Hari Ini, Quick Capture, dan Kanban Proyek.
            </p>
          </BentoCard>
        </div>
      </div>
    </AppLayout>
  );
}
