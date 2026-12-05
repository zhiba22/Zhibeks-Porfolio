import { GraduationCap, School } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Page, SectionHeading } from '@/components/Page';

export function EducationPage() {
  const { t } = useLanguage();
  useDocumentMeta('education');

  return (
    <Page pageKey="education" intro={t.education.intro}>
      <section className="mt-10">
        <SectionHeading>{t.education.currentHeading}</SectionHeading>
        <div className="mt-4 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <span className="mt-0.5 rounded-md bg-accent-50 p-2 text-accent-600">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-neutral-900">{t.education.university}</p>
              <dl className="mt-3 space-y-1 text-sm text-neutral-600">
                <div className="flex gap-2">
                  <dt className="font-medium text-neutral-800">
                    {t.education.majorLabel}:
                  </dt>
                  <dd>{t.education.major}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-medium text-neutral-800">{t.education.yearLabel}:</dt>
                  <dd>{t.education.year}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <SectionHeading>{t.education.previousHeading}</SectionHeading>
        <div className="mt-4 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <span className="mt-0.5 rounded-md bg-accent-50 p-2 text-accent-600">
              <School className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-neutral-900">{t.education.school}</p>
              <dl className="mt-3 space-y-1 text-sm text-neutral-600">
                <div className="flex gap-2">
                  <dt className="font-medium text-neutral-800">
                    {t.education.profileLabel}:
                  </dt>
                  <dd>{t.education.profile}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </Page>
  );
}
