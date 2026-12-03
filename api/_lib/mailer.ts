import nodemailer from 'nodemailer';

export interface EmailPayload {
  subject: string;
  replyTo?: string;
  text: string;
  html: string;
}

export function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Sends a notification email to Fathima's Gmail via Nodemailer (Gmail SMTP)
 * or Resend API fallback. Returns { sent, provider }.
 */
export async function sendNotificationEmail(
  payload: EmailPayload
): Promise<{ sent: boolean; provider: string }> {
  const toEmail = process.env.NOTIFY_EMAIL || process.env.GMAIL_USER || 'roshni.m.k.s20@gmail.com';
  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD;

  if (gmailUser && gmailPass) {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass
      }
    });

    await transporter.sendMail({
      from: `"Lady Iron Man Studio" <${gmailUser}>`,
      to: toEmail,
      replyTo: payload.replyTo,
      subject: payload.subject,
      text: payload.text,
      html: payload.html
    });

    return { sent: true, provider: 'gmail-smtp' };
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'Lady Iron Man Studio <onboarding@resend.dev>',
        to: [toEmail],
        reply_to: payload.replyTo,
        subject: payload.subject,
        text: payload.text,
        html: payload.html
      })
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Resend failed (${res.status}): ${errText}`);
    }

    return { sent: true, provider: 'resend' };
  }

  return { sent: false, provider: 'none' };
}
