import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

interface FormState {
  name: string;
  email: string;
  message: string;
}

type FieldErrors = Partial<Record<keyof FormState, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MESSAGE_MIN = 10;
const MESSAGE_MAX = 1000;
// eslint-disable-next-line no-control-regex -- intentional: strip control characters from user input
const CONTROL_CHARS = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;

function sanitize(value: string): string {
  return value
    .split('')
    .filter((ch) => !CONTROL_CHARS.test(ch))
    .join('');
}

export function ContactForm() {
  const { t } = useLanguage();
  const f = t.contact.form;

  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sent, setSent] = useState(false);

  const validate = (state: FormState): FieldErrors => {
    const next: FieldErrors = {};
    if (!state.name) next.name = f.errors.nameRequired;
    if (!state.email) next.email = f.errors.emailRequired;
    else if (!EMAIL_RE.test(state.email)) next.email = f.errors.emailInvalid;
    if (!state.message) next.message = f.errors.messageRequired;
    else if (state.message.length < MESSAGE_MIN || state.message.length > MESSAGE_MAX)
      next.message = f.errors.messageLength;
    return next;
  };

  const update = (field: keyof FormState) => (value: string) => {
    const state = { ...form, [field]: sanitize(value) };
    setForm(state);
    if (errors[field as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [field]: validate(state)[field] }));
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (honeypot) return; // bot filled the hidden field — silently drop
    const clean: FormState = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };
    const nextErrors = validate(clean);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = `${clean.name} — ${t.meta.siteTitle}`;
    const body = `${clean.message}\n\n${clean.name}\n${clean.email}`;
    window.location.href = `mailto:${t.contact.emailValue}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const errorText = (field: keyof FieldErrors) => errors[field] ?? '';
  const inputClass = (hasError: boolean) =>
    `mt-1 w-full rounded-md border px-3 py-2 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-500 focus:ring-red-500'
        : 'border-neutral-300 focus:ring-accent-600 focus:border-accent-600'
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-neutral-800">
            {f.name}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={100}
            value={form.name}
            onChange={(e) => update('name')(e.target.value)}
            aria-invalid={Boolean(errorText('name'))}
            aria-describedby={errorText('name') ? 'contact-name-error' : undefined}
            className={inputClass(Boolean(errorText('name')))}
          />
          <p id="contact-name-error" aria-live="polite" className="mt-1 text-xs text-red-600">
            {errorText('name')}
          </p>
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-neutral-800">
            {f.email}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            value={form.email}
            onChange={(e) => update('email')(e.target.value)}
            aria-invalid={Boolean(errorText('email'))}
            aria-describedby={errorText('email') ? 'contact-email-error' : undefined}
            className={inputClass(Boolean(errorText('email')))}
          />
          <p id="contact-email-error" aria-live="polite" className="mt-1 text-xs text-red-600">
            {errorText('email')}
          </p>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-neutral-800">
          {f.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          maxLength={MESSAGE_MAX}
          value={form.message}
          onChange={(e) => update('message')(e.target.value)}
          aria-invalid={Boolean(errorText('message'))}
          aria-describedby={errorText('message') ? 'contact-message-error' : undefined}
          className={inputClass(Boolean(errorText('message')))}
        />
        <p id="contact-message-error" aria-live="polite" className="mt-1 text-xs text-red-600">
          {errorText('message')}
        </p>
      </div>

      {/* honeypot: hidden from humans, filled only by bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-md bg-accent-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-700"
      >
        <Send className="h-4 w-4" />
        {f.send}
      </button>

      <p aria-live="polite" className="text-sm text-neutral-600">
        {sent ? f.note : ''}
      </p>
    </form>
  );
}