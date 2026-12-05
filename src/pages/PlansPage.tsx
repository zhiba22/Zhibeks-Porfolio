import { Check } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Page, SectionHeading } from '@/components/Page';

export function PlansPage() {
  const { t } = useLanguage();
  useDocumentMeta('plans');

  return (
    <Page pageKey="plans" intro={t.plans.intro}>
      <section className="mt-10">
        <SectionHeading>{t.plans.pointsHeading}</SectionHeading>
        <ul className="mt-4 space-y-3">
          {t.plans.points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-neutral-700">
              <span className="mt-0.5 rounded-full bg-accent-50 p-1 text-accent-600">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  );
}
