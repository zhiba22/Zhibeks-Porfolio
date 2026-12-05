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
        <div className="mt-4 space-y-3">
          {t.plans.points.map((point) => (
            <p key={point} className="max-w-3xl leading-relaxed text-neutral-700">
              {point}
            </p>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <SectionHeading>{t.plans.stepsHeading}</SectionHeading>
        <ol className="mt-4 flex flex-wrap items-center gap-2">
          {t.plans.steps.map((step, index) => (
            <li key={step} className="flex items-center gap-2">
              <span
                className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                  index === 0
                    ? 'bg-accent-600 text-white'
                    : 'border border-neutral-300 bg-white text-neutral-700'
                }`}
              >
                {step}
              </span>
              {index < t.plans.steps.length - 1 && (
                <span aria-hidden="true" className="text-neutral-400">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
      </section>
    </Page>
  );
}
