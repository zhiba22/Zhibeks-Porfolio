import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

export function NotFoundPage() {
  const { t } = useLanguage();
  useDocumentMeta('notFound');

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
      <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
        {t.notFound.title}
      </h1>
      <p className="mt-4 max-w-md text-neutral-600">{t.notFound.message}</p>
      <Link
        to="/"
        className="mt-8 rounded-md bg-accent-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-700"
      >
        {t.notFound.backHome}
      </Link>
    </main>
  );
}
