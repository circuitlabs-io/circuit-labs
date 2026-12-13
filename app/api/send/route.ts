import { Resend } from 'resend';

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status });
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return json({ error: "Email service not configured" }, 503);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid request" }, 400);
  }

  const { name, fullname, email, message, website } = (body ?? {}) as Record<
    string,
    unknown
  >;

  // Hidden "website" field; bots that fill it get a fake success.
  if (typeof website === 'string' && website.trim() !== '') {
    return json({ ok: true });
  }

  const rawName = typeof name === 'string' ? name : typeof fullname === 'string' ? fullname : null;

  if (
    typeof rawName !== 'string' ||
    typeof email !== 'string' ||
    typeof message !== 'string'
  ) {
    return json({ error: "Missing fields" }, 400);
  }

  const senderName = rawName.replace(/[\r\n]+/g, ' ').trim();
  const senderEmail = email.trim();
  const text = message.trim();

  if (!senderName || !senderEmail || !text) {
    return json({ error: "Missing fields" }, 400);
  }

  if (
    senderName.length > MAX_NAME_LENGTH ||
    senderEmail.length > MAX_EMAIL_LENGTH ||
    text.length > MAX_MESSAGE_LENGTH
  ) {
    return json({ error: "Message too long" }, 400);
  }

  if (!EMAIL_PATTERN.test(senderEmail)) {
    return json({ error: "Invalid email" }, 400);
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: 'CircuitLabs <contact@circuitlabs.io>',
      to: ['lana@circuitlabs.io'],
      replyTo: senderEmail,
      subject: `New message from ${senderName}`,
      text: `Name: ${senderName}\nEmail: ${senderEmail}\nMessage:\n${text}`,
      html: `
        <h3>New Message Form Website</h3>
        <p><strong>Name:</strong> ${escapeHtml(senderName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(senderEmail)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(text).replace(/\n/g, '<br>')}</p>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return json({ error: "Failed to send message" }, 500);
    }

    return json({ ok: true });

  } catch (error) {
    console.error('Server error:', error);
    return json({ error: 'Internal server error' }, 500);
  }
}
