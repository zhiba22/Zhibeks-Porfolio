import { useLanguage } from '@/i18n/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card, Page, SectionHeading } from '@/components/Page';

export function ProjectsPage() {
  const { t } = useLanguage();
  useDocumentMeta('projects');

  return (
    <Page pageKey="projects" intro={t.projects.intro}>
      <section className="mt-10">
        <SectionHeading>{t.projects.itemsHeading}</SectionHeading>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {t.projects.items.map((project) => (
            <Card key={project.name}>
              <h3 className="font-semibold text-neutral-900">{project.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {project.description}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </Page>
  );
}
