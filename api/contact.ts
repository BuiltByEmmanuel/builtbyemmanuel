declare const process: { env: Record<string, string | undefined> };

const CONTACT_EMAIL = 'builtbyemmanuel@yahoo.com';

interface ContactBody {
  name?: string;
  email?: string;
  service?: string;
  timeline?: string;
  brief?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Vercel Serverless Function that forwards portfolio contact inquiries via Resend.
 */
export async function POST(request: Request): Promise<Response> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: 'Server email configuration missing (RESEND_API_KEY).' },
      { status: 500 }
    );
  }

  let body: ContactBody;
  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return Response.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const name = (body.name ?? '').trim();
  const email = (body.email ?? '').trim();
  const service = (body.service ?? 'General Inquiry').trim();
  const timeline = (body.timeline ?? 'Not specified').trim();
  const brief = (body.brief ?? '').trim() || 'No additional brief provided.';

  if (!name || !email) {
    return Response.json(
      { error: 'Name and email are required.' },
      { status: 400 }
    );
  }

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #141414;">
      <h2 style="margin: 0 0 12px;">New Portfolio Inquiry</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Focus Area:</strong> ${escapeHtml(service)}</p>
      <p><strong>Target Timeline:</strong> ${escapeHtml(timeline)}</p>
      <p><strong>Project Goals:</strong></p>
      <p style="white-space: pre-wrap; background: #f5f5f5; padding: 12px 16px; border-radius: 8px;">${escapeHtml(brief)}</p>
    </div>
  `;

  const resendResponse = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'BuiltByEmmanuel Portfolio <onboarding@resend.dev>',
      to: [CONTACT_EMAIL],
      reply_to: email,
      subject: `New Portfolio Inquiry (${service}) from ${name}`,
      html,
    }),
  });

  if (!resendResponse.ok) {
    const errData = (await resendResponse.json().catch(() => null)) as
      | { message?: string }
      | null;
    return Response.json(
      { error: errData?.message || 'Failed to send email via Resend.' },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}
