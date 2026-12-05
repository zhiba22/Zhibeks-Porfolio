import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card, SectionHeading } from '@/components/Page';

const quickLinks = [
  { to: '/education', key: 'education' },
  { to: '/learning', key: 'learning' },
  { to: '/activities', key: 'activities' },
  { to: '/projects', key: 'projects' },
  { to: '/plans', key: 'plans' },
  { to: '/contact', key: 'contact' },
] as const;

export function HomePage() {
  const { t } = useLanguage();
  useDocumentMeta('home');

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10">
      <section className="grid items-center gap-8 sm:grid-cols-[1fr_auto]">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            {t.home.name}
          </h1>
          <p className="mt-2 text-base font-medium text-accent-700">{t.home.tagline}</p>
          <p className="mt-3 max-w-xl text-lg text-neutral-600">{t.home.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="rounded-md bg-accent-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-700"
            >
              {t.home.ctaProjects}
            </Link>
            <Link
              to="/contact"
              className="rounded-md border border-neutral-300 bg-white px-5 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:border-accent-600 hover:text-accent-700"
            >
              {t.home.ctaContact}
            </Link>
          </div>
        </div>
        <div
          className="flex h-40 w-40 items-center justify-center rounded-full border-2 border-dashed border-neutral-300 bg-neutral-50 text-center text-sm text-neutral-400 sm:h-44 sm:w-44"
          role="img"
          aria-label={t.home.photoAlt}
        >
          {t.home.photoAlt}
        </div>
      </section>
    </main>
  );
}
