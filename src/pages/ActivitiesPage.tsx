import { useLanguage } from '@/i18n/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card, Page, SectionHeading } from '@/components/Page';

export function ActivitiesPage() {
  const { t } = useLanguage();
  useDocumentMeta('activities');

  return (
    <Page pageKey="activities" intro={t.activities.intro}>
      <section className="mt-10">
        <SectionHeading>{t.activities.hobbiesHeading}</SectionHeading>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {t.activities.hobbies.map((hobby) => (
            <li key={hobby}>
              <Card>
                <p className="text-neutral-800">{hobby}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <SectionHeading>{t.activities.extracurricularHeading}</SectionHeading>
        <ul className="mt-4 space-y-3">
          {t.activities.extracurricular.map((item) => (
            <li key={item} className="flex gap-3 text-neutral-700">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <SectionHeading>{t.activities.achievementsHeading}</SectionHeading>
        <div className="mt-4">
          <Card>
            <p className="text-neutral-600">{t.activities.achievements}</p>
          </Card>
        </div>
      </section>
    </Page>
  );
}
