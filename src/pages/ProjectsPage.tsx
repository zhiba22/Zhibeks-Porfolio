import { ExternalLink } from 'lucide-react';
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
              <p className="mt-1 text-xs font-medium text-accent-700">{project.stack}</p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {project.description}
              </p>
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent-600 hover:text-accent-700"
                >
                  {project.linkLabel}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <p className="mt-3 text-sm text-neutral-400">{project.linkLabel}</p>
              )}
            </Card>
          ))}
        </div>
      </section>
    </Page>
  );
}
