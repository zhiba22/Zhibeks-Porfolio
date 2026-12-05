import { useEffect } from 'react';
import { useLanguage, type Dict } from '@/i18n/LanguageContext';

export function useDocumentMeta(pageKey: keyof Dict['meta']['pages']) {
  const { t } = useLanguage();
  const meta = t.meta.pages[pageKey];
  const name = t.home.name;

  useEffect(() => {
    document.title = `${meta.title} — ${name}`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', meta.description);
  }, [meta.title, meta.description, name]);
}
