import { GraduationCap, School, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Page, SectionHeading } from '@/components/Page';

export function EducationPage() {
  const { t } = useLanguage();
  useDocumentMeta('education');

  return (
    <Page pageKey="education" intro={t.education.intro}>
      <section className="mt-10">
        <SectionHeading>{t.education.timelineHeading}</SectionHeading>
        <ol className="mt-6 space-y-6 border-l-2 border-neutral-200 pl-6">
          {t.education.items.map((item, index) => {
            const isNext = index === t.education.items.length - 1;
            const Icon = isNext ? ArrowRight : index === 0 ? School : GraduationCap;
            return (
              <li key={item.school} className="relative">
                <span
                  className={`absolute -left-[37px] flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                    isNext
                      ? 'border-accent-600 bg-white text-accent-600'
                      : 'border-accent-600 bg-accent-600 text-white'
                  }`}
                >
                  <Icon className="h-3 w-3" />
                </span>
                <div className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-neutral-900">{item.school}</h3>
                    {item.period && (
                      <span className="rounded-full bg-accent-50 px-2.5 py-0.5 text-xs font-medium text-accent-700">
                        {item.period}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </Page>
  );
}
