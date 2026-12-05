import { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider, useLanguage } from '@/i18n/LanguageContext';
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

function PageTitle() {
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

  const meta = t.meta.pages[pageKey];

  useEffect(() => {
    document.title = `${meta.title} — ${t.meta.siteTitle}`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', meta.description);
  }, [meta.title, meta.description, t.meta.siteTitle]);

  return null;
}

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-neutral-50">
      <ScrollToTop />
      <PageTitle />
      <Header />
      <div className="flex flex-1 flex-col">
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
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <HashRouter>
        <Layout />
      </HashRouter>
    </LanguageProvider>
  );
}
