export interface InquiryPayload {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

export type InquiryErrors = Partial<Record<keyof InquiryPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiry(values: InquiryPayload): InquiryErrors {
  const errors: InquiryErrors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!values.service) errors.service = 'Please select a service.';
  if (!values.budget) errors.budget = 'Please choose an estimated budget.';
  if (values.message.trim().length < 15) {
    errors.message = 'Please share a bit more about your project or goals (at least 15 characters).';
  }
  return errors;
}

export type SubmitStatus = 'sent' | 'unconfigured' | 'failed';

/**
 * Submits the inquiry to:
 * 1) Supabase `inquiries` table (if NEXT_PUBLIC_SUPABASE_URL & NEXT_PUBLIC_SUPABASE_ANON_KEY are set), or
 * 2) Custom NEXT_PUBLIC_CONTACT_ENDPOINT webhook, or
 * 3) Returns 'unconfigured' so the UI triggers an honest email fallback without faking delivery.
 */
export async function submitInquiry(
  payload: InquiryPayload,
  config: { supabaseUrl: string; supabaseKey: string; endpoint: string },
): Promise<SubmitStatus> {
  if (config.supabaseUrl && config.supabaseKey) {
    try {
      const { createClient } = await import('@supabase/supabase-js');
      const supabase = createClient(config.supabaseUrl, config.supabaseKey);
      const { error } = await supabase.from('inquiries').insert([
        {
          name: payload.name.trim(),
          email: payload.email.trim(),
          company: payload.company.trim() || null,
          service: payload.service,
          budget: payload.budget,
          message: payload.message.trim(),
        },
      ]);
      return error ? 'failed' : 'sent';
    } catch {
      return 'failed';
    }
  }

  if (config.endpoint) {
    try {
      const res = await fetch(config.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      return res.ok ? 'sent' : 'failed';
    } catch {
      return 'failed';
    }
  }

  return 'unconfigured';
}

export function buildWhatsAppUrl(baseWhatsappHref: string, payload: InquiryPayload): string {
  const lines = [
    'Hello Innovex Digital Solutions,',
    '',
    `Name: ${payload.name.trim()}`,
    `Email: ${payload.email.trim()}`,
    ...(payload.company.trim() ? [`Company: ${payload.company.trim()}`] : []),
    `Service: ${payload.service}`,
    `Budget: ${payload.budget}`,
    '',
    'Message:',
    payload.message.trim(),
  ];
  const sep = baseWhatsappHref.includes('?') ? '&' : '?';
  return `${baseWhatsappHref}${sep}text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildMailtoUrl(recipientEmail: string, payload: InquiryPayload): string {
  const subject = encodeURIComponent(`${payload.service} inquiry from ${payload.name}`);
  const companyLine = payload.company.trim() ? `\nCompany: ${payload.company.trim()}` : '';
  const body = encodeURIComponent(
    `${payload.message.trim()}\n\n---\nName: ${payload.name.trim()}\nEmail: ${payload.email.trim()}${companyLine}\nService: ${payload.service}\nBudget: ${payload.budget}`,
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

