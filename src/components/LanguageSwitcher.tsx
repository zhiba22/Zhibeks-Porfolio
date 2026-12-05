import { useLanguage, type Language } from '@/i18n/LanguageContext';
import { Check } from 'lucide-react';

const options: { code: Language; label: string; ariaKey: 'switchToKZ' | 'switchToRU' | 'switchToEN' }[] = [
  { code: 'kk', label: 'KZ', ariaKey: 'switchToKZ' },
  { code: 'ru', label: 'RU', ariaKey: 'switchToRU' },
  { code: 'en', label: 'EN', ariaKey: 'switchToEN' },
];

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      className="flex items-center rounded-md border border-neutral-200 p-0.5"
      role="group"
      aria-label={t.nav.languageLabel}
    >
      {options.map(({ code, label, ariaKey }) => {
        const active = language === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLanguage(code)}
            aria-pressed={active}
            aria-label={t.nav[ariaKey]}
            tabIndex={active ? 0 : -1}
            className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-600 ${
              active
                ? 'bg-accent-600 text-white'
                : 'text-neutral-600 hover:text-accent-600'
            }`}
          >
            {label}
            {active && <Check className="h-3 w-3" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}
