import { DisciplineCategory } from '../data/portfolioData';

export const CONTACT_EMAIL = 'builtbyemmanuel@yahoo.com';

export interface ContactInquiryPayload {
  name: string;
  email: string;
  service: Exclude<DisciplineCategory, 'All'>;
  timeline: string;
  brief: string;
}

/**
 * Submits a portfolio contact inquiry via the Vercel /api/contact Resend endpoint.
 */
export async function submitContactInquiry(payload: ContactInquiryPayload): Promise<void> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name.trim(),
        email: payload.email.trim(),
        service: payload.service,
        timeline: payload.timeline,
        brief: payload.brief.trim(),
      }),
      signal: controller.signal,
    });

    const data = (await response.json().catch(() => null)) as
      | { ok?: boolean; error?: string }
      | null;

    if (!response.ok || !data?.ok) {
      throw new Error(
        data?.error || 'Could not send your message right now. Please try again.'
      );
    }
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new Error('Request timed out. Please try again.');
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}
