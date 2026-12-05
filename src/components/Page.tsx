import type { ReactNode } from 'react';
import { useLanguage, type Dict } from '@/i18n/LanguageContext';

interface PageProps {
  pageKey: keyof Dict['meta']['pages'];
  intro?: string;
  children: ReactNode;
}

export function Page({ pageKey, intro, children }: PageProps) {
  const { t } = useLanguage();
  const meta = t.meta.pages[pageKey];

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10">
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
          {meta.title}
        </h1>
        {intro && <p className="mt-3 max-w-2xl text-base text-neutral-600">{intro}</p>}
      </section>
      {children}
    </main>
  );
}

export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-xl font-semibold tracking-tight text-neutral-900">{children}</h2>
  );
}

export function Card({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      {children}
    </div>
  );
}
