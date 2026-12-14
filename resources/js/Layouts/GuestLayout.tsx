import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { BentoCard } from '@/Components/ui/BentoCard';
import { TaskaraLogo } from '@/Components/ui/TaskaraLogo';

interface GuestLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
}

export default function GuestLayout({ children, title, subtitle }: GuestLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4 py-10">
      <div className="mb-6">
        <Link href="/">
          <TaskaraLogo />
        </Link>
      </div>

      <BentoCard className="w-full max-w-md" surface="default" elevation="hardLg" padding="lg">
        {title ? (
          <div className="mb-6 text-center">
            <h1 className="font-display text-2xl font-bold text-ink">{title}</h1>
            {subtitle ? (
              <p className="mt-1 text-sm text-ink-muted">{subtitle}</p>
            ) : null}
          </div>
        ) : null}
        {children}
      </BentoCard>
    </div>
  );
}
