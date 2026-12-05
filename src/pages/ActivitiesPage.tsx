import { useLanguage } from '@/i18n/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card, Page, SectionHeading } from '@/components/Page';
import { shelfItems, shelfOneLiners } from '@/data/shelf';

const typeLabels: Record<string, 'manga' | 'film' | 'series'> = {
  manga: 'manga',
  film: 'film',
  series: 'series',
};

export function ActivitiesPage() {
  const { t, language } = useLanguage();
  useDocumentMeta('activities');

  return (
    <Page pageKey="activities" intro={t.activities.intro}>
      <section className="mt-10">
        <SectionHeading>{t.activities.achievementsHeading}</SectionHeading>
        <ul className="mt-4 space-y-3">
          {t.activities.achievements.map((achievement) => (
            <li key={achievement} className="flex items-start gap-3 text-neutral-700">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-600" />
              <span>{achievement}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <SectionHeading>{t.activities.basketballHeading}</SectionHeading>
        <div className="mt-4">
          <Card>
            <p className="leading-relaxed text-neutral-600">{t.activities.basketball}</p>
          </Card>
        </div>
      </section>

      <section className="mt-10">
        <SectionHeading>{t.activities.volunteeringHeading}</SectionHeading>
        <div className="mt-4">
          <Card>
            <p className="leading-relaxed text-neutral-600">{t.activities.volunteering}</p>
          </Card>
        </div>
      </section>

      <section className="mt-10">
        <SectionHeading>{t.activities.shelfHeading}</SectionHeading>
        <p className="mt-2 max-w-2xl text-neutral-600">{t.activities.shelfIntro}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shelfItems.map((item) => (
            <Card key={item.titles.en}>
              <span className="inline-block rounded-full bg-accent-50 px-2.5 py-0.5 text-xs font-medium text-accent-700">
                {typeLabels[item.type]}
              </span>
              <h3 className="mt-2 font-semibold text-neutral-900">
                {item.titles[language]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {shelfOneLiners[item.titles.en][language]}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </Page>
  );
}
