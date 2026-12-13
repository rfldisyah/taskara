import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { BentoCard } from '@/Components/ui/BentoCard';
import { PillButton } from '@/Components/ui/PillButton';
import { TaskaraLogo } from '@/Components/ui/TaskaraLogo';

interface StaticSection {
  heading: string;
  body: string;
}

interface StaticPageProps {
  title: string;
  subtitle: string;
  sections: StaticSection[];
}

export default function StaticPage({ title, subtitle, sections }: StaticPageProps) {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Head title={title} />

      <header className="mx-auto flex max-w-[900px] items-center justify-between px-4 py-6 md:px-8">
        <Link href="/">
          <TaskaraLogo />
        </Link>
        <Link href="/">
          <PillButton variant="secondary" size="sm">
            <ArrowLeft className="h-4 w-4" />
            Kembali
          </PillButton>
        </Link>
      </header>

      <main className="mx-auto max-w-[900px] px-4 pb-16 pt-4 md:px-8">
        <BentoCard surface="default" elevation="hardLg" padding="lg" className="space-y-6">
          <header className="border-b-2 border-line pb-5">
            <h1 className="font-display text-3xl font-bold text-ink">{title}</h1>
            <p className="mt-2 text-sm text-ink-muted">{subtitle}</p>
          </header>

          <div className="space-y-6">
            {sections.map((section) => (
              <section key={section.heading} className="space-y-1.5">
                <h2 className="font-display text-lg font-bold text-ink">
                  {section.heading}
                </h2>
                <p className="text-sm leading-relaxed text-ink-soft md:text-base">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </BentoCard>
      </main>
    </div>
  );
}
