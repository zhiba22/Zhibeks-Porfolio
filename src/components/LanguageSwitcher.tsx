import { languages, useLanguage } from '@/i18n/LanguageContext';

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      className="flex items-center rounded-md border border-neutral-200 p-0.5"
      role="group"
      aria-label={t.nav.languageLabel}
    >
      {languages.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          onClick={() => setLanguage(code)}
          aria-pressed={language === code}
          className={`rounded px-2 py-1 text-xs font-medium transition-colors ${
            language === code
              ? 'bg-accent-600 text-white'
              : 'text-neutral-600 hover:text-accent-600'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
