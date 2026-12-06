import { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider, useLanguage, type Dict } from '@/i18n/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/HomePage';
import { EducationPage } from '@/pages/EducationPage';
import { LearningPage } from '@/pages/LearningPage';
import { ActivitiesPage } from '@/pages/ActivitiesPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { PlansPage } from '@/pages/PlansPage';
import { ContactPage } from '@/pages/ContactPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageMeta({ pageKey }: { pageKey: keyof Dict['meta']['pages'] }) {
  useDocumentMeta(pageKey);
  return null;
}

function ErrorFallback() {
  const { t } = useLanguage();
  return (
    <main
      id="main"
      className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-20 text-center"
    >
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
        {t.errors.title}
      </h1>
      <p className="mt-4 max-w-md text-neutral-600">{t.errors.message}</p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-8 rounded-md bg-accent-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-700"
      >
        {t.errors.reload}
      </button>
    </main>
  );
}

function Layout() {
  const { pathname } = useLocation();
  const { t } = useLanguage();

  const pageKey = (() => {
    switch (pathname) {
      case '/':
        return 'home';
      case '/education':
        return 'education';
      case '/learning':
        return 'learning';
      case '/activities':
        return 'activities';
      case '/projects':
        return 'projects';
      case '/plans':
        return 'plans';
      case '/contact':
        return 'contact';
      default:
        return 'notFound';
    }
  })() as 'home' | 'education' | 'learning' | 'activities' | 'projects' | 'plans' | 'contact' | 'notFound';

  return (
    <div className="flex min-h-screen flex-col bg-neutral-50">
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        {t.a11y.skipToContent}
      </a>
      <ScrollToTop />
      <PageMeta pageKey={pageKey} />
      <Header />
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col focus:outline-none">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="/learning" element={<LearningPage />} />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/plans" element={<PlansPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <HashRouter>
        <ErrorBoundary renderFallback={() => <ErrorFallback />}>
          <Layout />
        </ErrorBoundary>
      </HashRouter>
    </LanguageProvider>
  );
}