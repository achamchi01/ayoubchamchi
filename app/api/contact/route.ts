import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const rateBucket = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateBucket.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateBucket.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBucket.set(ip, timestamps);
  return false;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a minute and try again.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const honeypot = typeof body._gotcha === 'string' ? body._gotcha.trim() : '';

    // Silently accept bot submissions that fill the hidden honeypot
    if (honeypot) {
      return NextResponse.json({ ok: true });
    }

    if (!name || name.length < 2 || name.length > 120) {
      return NextResponse.json({ error: 'Please enter a valid name.' }, { status: 400 });
    }
    if (!email || !EMAIL_RE.test(email) || email.length > 200) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (!message || message.length < 5 || message.length > 5000) {
      return NextResponse.json({ error: 'Please enter a message (at least 5 characters).' }, { status: 400 });
    }

    const gmailUser = process.env.GMAIL_USER || 'ayoubuv@gmail.com';
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
    const toEmail = process.env.CONTACT_TO_EMAIL || 'ayoubuv@gmail.com';

    if (!gmailAppPassword) {
      console.error('[api/contact] Missing GMAIL_APP_PASSWORD environment variable.');
      return NextResponse.json(
        { error: 'Mail service is not configured yet. Please add GMAIL_APP_PASSWORD in .env and restart.' },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: toEmail,
      replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
      subject: `New Portfolio Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #0b0f11; color: #f4f7f6; padding: 28px; border-radius: 16px; border: 1px solid #1f292b;">
          <h2 style="margin: 0 0 16px; color: #3bc5ac; font-size: 20px;">New Portfolio Inquiry</h2>
          <p style="margin: 0 0 8px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 0 0 20px;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color: #3bc5ac;">${escapeHtml(email)}</a></p>
          <div style="background: #12181b; padding: 16px; border-radius: 12px; border: 1px solid #222e31; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</div>
          <p style="margin: 20px 0 0; font-size: 12px; color: #8b999c;">Hit Reply in Gmail to respond directly to ${escapeHtml(name)}.</p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[api/contact] Failed to send email:', err);
    return NextResponse.json(
      { error: 'Could not send message right now. Please try again or email directly.' },
      { status: 500 }
    );
  }
}
