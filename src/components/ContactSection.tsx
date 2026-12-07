'use client';

import { CheckCircle2, Mail, MessageCircle, Phone } from 'lucide-react';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { contactConfig, site } from '@/data/site';
import { buildWhatsAppUrl, submitInquiry, validateInquiry, type InquiryErrors, type InquiryPayload } from '@/lib/contact';
import Reveal from './ui/Reveal';
import SectionHeading from './ui/SectionHeading';

const initialValues: InquiryPayload = {
  name: '',
  email: '',
  company: '',
  service: '',
  budget: '',
  message: '',
};

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-ink sm:mb-2 sm:text-sm">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactSection({ defaultService = '' }: { defaultService?: string }) {
  const [values, setValues] = useState<InquiryPayload>({ ...initialValues, service: defaultService });
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof InquiryPayload]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateInquiry(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstKey = Object.keys(found)[0];
      document.getElementById(`inquiry-${firstKey}`)?.focus();
      return;
    }

    const url = buildWhatsAppUrl(site.whatsappHref, values);
    setWhatsappUrl(url);

    // Optionally persist to Supabase / webhook if configured in env without blocking the WhatsApp redirect
    if ((contactConfig.supabaseUrl && contactConfig.supabaseKey) || contactConfig.endpoint) {
      void submitInquiry(values, contactConfig);
    }

    const popup = window.open(url, '_blank', 'noopener,noreferrer');
    if (!popup) {
      window.location.href = url;
    }
  };

  const bindField = (key: keyof InquiryPayload) => ({
    id: `inquiry-${key}`,
    name: key,
    value: values[key],
    onChange,
    'aria-invalid': errors[key] ? (true as const) : undefined,
    'aria-describedby': errors[key] ? `inquiry-${key}-error` : undefined,
    className: 'field',
  });

  return (
    <section id="contact" className="section border-t border-border bg-surface" aria-labelledby="contact-heading">
      <div className="container-x grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            label="Contact"
            title="Let's Talk"
            description="Tell us about your business, what you want to improve and how Innovex Digital Solutions can help you grow."
            id="contact-heading"
          />

          <Reveal delay={0.08} className="mt-6 grid grid-cols-3 gap-2 sm:mt-10 sm:grid-cols-1 sm:gap-3.5">
            <a
              href={site.phoneHref}
              className="flex min-w-0 flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-canvas px-2 py-3 text-center transition-colors hover:border-accent/40 sm:flex-row sm:justify-start sm:gap-4 sm:p-4 sm:text-left"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-border bg-surface text-accent sm:h-10 sm:w-10">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-ink sm:text-sm">Call Us</p>
                <p className="truncate text-[11px] text-secondary sm:text-xs">{site.phone}</p>
              </div>
            </a>

            <a
              href={`mailto:${site.email}`}
              className="flex min-w-0 flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-canvas px-2 py-3 text-center transition-colors hover:border-accent/40 sm:flex-row sm:justify-start sm:gap-4 sm:p-4 sm:text-left"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-border bg-surface text-accent sm:h-10 sm:w-10">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-ink sm:text-sm">Email</p>
                <p className="hidden truncate text-xs text-secondary sm:block">{site.email}</p>
              </div>
            </a>

            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-canvas px-2 py-3 text-center transition-colors hover:border-accent/40 sm:flex-row sm:justify-start sm:gap-4 sm:p-4 sm:text-left"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-border bg-surface text-accent sm:h-10 sm:w-10">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-ink sm:text-sm">WhatsApp</p>
                <p className="hidden text-xs text-secondary sm:block">Direct project discussion</p>
              </div>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="card space-y-4 p-5 sm:space-y-5 sm:p-8" aria-label="Project inquiry form">
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              <Field id="inquiry-name" label="Name" required error={errors.name}>
                <input {...bindField('name')} type="text" autoComplete="name" placeholder="Your full name" />
              </Field>
              <Field id="inquiry-email" label="Email" required error={errors.email}>
                <input {...bindField('email')} type="email" autoComplete="email" placeholder="you@company.com" />
              </Field>
            </div>

            <Field id="inquiry-company" label="Company" error={errors.company}>
              <input {...bindField('company')} type="text" autoComplete="organization" placeholder="Company or business name (optional)" />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              <Field id="inquiry-service" label="Service" required error={errors.service}>
                <select {...bindField('service')}>
                  <option value="">Select a service…</option>
                  {contactConfig.services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="inquiry-budget" label="Budget" required error={errors.budget}>
                <select {...bindField('budget')}>
                  <option value="">Select budget range…</option>
                  {contactConfig.budgets.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field id="inquiry-message" label="Message" required error={errors.message}>
              <textarea
                {...bindField('message')}
                rows={4}
                placeholder="Tell us about your business, website goals or growth priorities…"
                className="field resize-y"
              />
            </Field>

            <button
              type="submit"
              className="btn-primary w-full justify-center sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send Inquiry
            </button>

            <div aria-live="polite" className="min-h-[1.25rem] text-sm">
              {whatsappUrl && (
                <p className="flex items-start gap-2 text-accent">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Redirecting to WhatsApp with your inquiry details. If it didn&apos;t open automatically,{' '}
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-ink underline"
                    >
                      click here to open WhatsApp
                    </a>
                    .
                  </span>
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
