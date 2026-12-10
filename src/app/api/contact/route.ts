import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import { contactEnvs } from '@/configs/envs';

// Server-only. RESEND_API_KEY is a secret env var on Netlify / .env locally.
// Lazily constructed so the build (without env vars) doesn't crash module init.
let resendClient: Resend | null = null;
function getResend() {
  resendClient ??= new Resend(process.env.RESEND_API_KEY ?? '');
  return resendClient;
}

type Payload = {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export async function POST(request: Request) {
  let payload: Payload;
  try {
    payload = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const name = payload.name?.trim() ?? '';
  const email = payload.email?.trim() ?? '';
  const topic = payload.topic?.trim() || 'N/A';
  const message = payload.message?.trim() ?? '';

  if (name.length < 2 || message.length < 2) {
    return NextResponse.json(
      { error: 'Name and message are required.' },
      { status: 400 },
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: 'A valid email address is required.' },
      { status: 400 },
    );
  }
  if (name.length > 100 || email.length > 200 || message.length > 5000) {
    return NextResponse.json({ error: 'Message too long.' }, { status: 413 });
  }

  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json(
      { error: 'Email service is not configured (missing RESEND_API_KEY).' },
      { status: 500 },
    );
  }

  const { data, error } = await getResend().emails.send({
    from: contactEnvs.from,
    to: [contactEnvs.to],
    replyTo: email,
    subject: `Portfolio: ${name} (${topic})`,
    text: `From: ${name} <${email}>\nTopic: ${topic}\n\n${message}`,
    html: [
      `<p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>`,
      `<p><strong>Topic:</strong> ${escapeHtml(topic)}</p>`,
      `<p><strong>Message:</strong></p>`,
      `<p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>`,
    ].join(''),
  });

  if (error) {
    return NextResponse.json(
      { error: error.message || 'Failed to send message.' },
      { status: 500 },
    );
  }

  return NextResponse.json({ success: true, id: data?.id });
}
