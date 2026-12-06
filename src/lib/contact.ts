import { DisciplineCategory } from '../data/portfolioData';

export const CONTACT_EMAIL = 'builtbyemmanuel@yahoo.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

export interface ContactInquiryPayload {
  name: string;
  email: string;
  service: Exclude<DisciplineCategory, 'All'>;
  timeline: string;
  brief: string;
}

/**
 * Submits a portfolio contact inquiry to Emmanuel's Gmail via FormSubmit.
 */
export async function submitContactInquiry(payload: ContactInquiryPayload): Promise<void> {
  const trimmedName = payload.name.trim();
  const trimmedEmail = payload.email.trim();
  const trimmedBrief = payload.brief.trim();

  const response = await fetch(FORMSUBMIT_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: trimmedName,
      email: trimmedEmail,
      _replyto: trimmedEmail,
      _subject: `New Portfolio Inquiry (${payload.service}) from ${trimmedName}`,
      service: payload.service,
      timeline: payload.timeline,
      message: trimmedBrief || 'No additional brief provided.',
      _template: 'table',
    }),
  });

  const data = (await response.json().catch(() => null)) as
    | { success?: boolean | string; message?: string }
    | null;

  const isSuccess =
    response.ok && (data?.success === true || data?.success === 'true');

  if (!isSuccess) {
    throw new Error(
      data?.message || 'Could not send your message right now. Please try again.'
    );
  }
}
