import { Github, Mail, ShieldCheck, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Card, Page, SectionHeading } from '@/components/Page';
import { ContactForm } from '@/components/ContactForm';

export function ContactPage() {
  const { t } = useLanguage();
  useDocumentMeta('contact');

  const links = [
    {
      icon: Github,
      label: t.contact.github,
      href: t.contact.githubValue,
      text: t.contact.githubValue.replace('https://', ''),
    },
    {
      icon: Mail,
      label: t.contact.email,
      href: `mailto:${t.contact.emailValue}`,
      text: t.contact.emailValue,
    },
  ];

  return (
    <Page pageKey="contact" intro={t.contact.intro}>
      <section className="mt-10">
        <SectionHeading>{t.contact.linksHeading}</SectionHeading>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {links.map(({ icon: Icon, label, href, text }) => (
            <Card key={label}>
              <span className="inline-flex rounded-md bg-accent-50 p-2 text-accent-600">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-3 font-semibold text-neutral-900">{label}</h3>
              <a
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="mt-1 inline-flex items-center gap-1.5 break-words text-sm text-accent-600 hover:text-accent-700"
              >
                {text}
                {!href.startsWith('mailto:') && <ExternalLink className="h-3.5 w-3.5" />}
              </a>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <SectionHeading>{t.contact.form.heading}</SectionHeading>
        <div className="mt-4 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
          <ContactForm />
        </div>
      </section>

      <section className="mt-10">
        <SectionHeading>{t.contact.privacyHeading}</SectionHeading>
        <div className="mt-4 flex items-start gap-4 rounded-lg border border-neutral-200 bg-neutral-50 p-5">
          <span className="mt-0.5 rounded-md bg-accent-50 p-2 text-accent-600">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <p className="text-sm leading-relaxed text-neutral-600">{t.contact.privacy}</p>
        </div>
      </section>
    </Page>
  );
}
