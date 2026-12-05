import { useLanguage } from '@/i18n/LanguageContext';

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-4xl px-4 py-6">
        <p className="text-sm text-neutral-500">{t.footer.text}</p>
      </div>
    </footer>
  );
}
