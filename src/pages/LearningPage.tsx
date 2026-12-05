import { useLanguage } from '@/i18n/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card, Page, SectionHeading } from '@/components/Page';

export function LearningPage() {
  const { t } = useLanguage();
  useDocumentMeta('learning');

  return (
    <Page pageKey="learning" intro={t.learning.intro}>
      <section className="mt-10">
        <SectionHeading>{t.learning.completedHeading}</SectionHeading>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.learning.subjects.map((subject) => (
            <Card key={subject.name}>
              <h3 className="font-semibold text-neutral-900">{subject.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {subject.description}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </Page>
  );
}
