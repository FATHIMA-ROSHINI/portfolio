import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getSupabaseAdmin } from './_lib/supabase.js';
import { escapeHtml, sendNotificationEmail } from './_lib/mailer.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const body = (req.body || {}) as Record<string, unknown>;
    const name = String(body.name || '').trim().slice(0, 120);
    const email = String(body.email || '').trim().slice(0, 160);
    const inquiryType = String(body.inquiryType || 'Freelance Website Build').trim().slice(0, 120);
    const message = String(body.message || '').trim().slice(0, 4000);
    const timeline = body.timeline ? String(body.timeline).trim().slice(0, 120) : null;
    const budgetTier = body.budgetTier ? String(body.budgetTier).trim().slice(0, 120) : null;
    const referenceProject = body.referenceProject
      ? String(body.referenceProject).trim().slice(0, 160)
      : null;

    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, error: 'Name, email, and project brief are required.' });
    }

    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
    }

    let savedId: string | null = null;
    let savedToDb = false;

    const supabase = getSupabaseAdmin();
    if (supabase) {
      const { data, error } = await supabase
        .from('project_inquiries')
        .insert({
          name,
          email,
          inquiry_type: inquiryType,
          message,
          timeline,
          budget_tier: budgetTier,
          reference_project: referenceProject
        })
        .select('id')
        .single();

      if (error) {
        console.error('Supabase insert inquiry error:', error);
      } else {
        savedId = data?.id ?? null;
        savedToDb = true;
      }
    }

    const emailResult = await sendNotificationEmail({
      subject: `[Portfolio Lead] ${inquiryType} — ${name}`,
      replyTo: email,
      text: [
        `New Portfolio Inquiry`,
        `---------------------`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Type: ${inquiryType}`,
        timeline ? `Timeline: ${timeline}` : null,
        budgetTier ? `Tier: ${budgetTier}` : null,
        referenceProject ? `Reference Project: ${referenceProject}` : null,
        ``,
        `Project Brief:`,
        message
      ]
        .filter(Boolean)
        .join('\n'),
      html: `
        <div style="font-family:Inter,Arial,sans-serif;background:#030303;color:#ffffff;padding:24px;border:1px solid #f5c542;border-radius:12px;max-width:600px;">
          <div style="font-size:11px;letter-spacing:2px;color:#f5c542;text-transform:uppercase;margin-bottom:8px;">
            MARK-FR // NEW PORTFOLIO INQUIRY
          </div>
          <h2 style="margin:0 0 16px;color:#ffffff;">${escapeHtml(inquiryType)}</h2>
          <p style="margin:6px 0;color:#d4d4d8;"><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>
          ${timeline ? `<p style="margin:6px 0;color:#d4d4d8;"><strong>Timeline:</strong> ${escapeHtml(timeline)}</p>` : ''}
          ${budgetTier ? `<p style="margin:6px 0;color:#d4d4d8;"><strong>Tier:</strong> ${escapeHtml(budgetTier)}</p>` : ''}
          ${referenceProject ? `<p style="margin:6px 0;color:#d4d4d8;"><strong>Reference Build:</strong> ${escapeHtml(referenceProject)}</p>` : ''}
          <div style="margin-top:16px;padding:14px;background:#0a0a0a;border:1px solid #3f3f46;border-radius:8px;white-space:pre-wrap;color:#ffffff;">
            ${escapeHtml(message)}
          </div>
          <p style="margin-top:16px;font-size:12px;color:#a1a1aa;">
            Hit Reply in Gmail to respond directly to ${escapeHtml(email)}.
          </p>
        </div>
      `
    });

    if (!savedToDb && !emailResult.sent) {
      return res.status(503).json({
        ok: false,
        error: 'Backend environment variables (Supabase / Gmail SMTP) are not configured yet.'
      });
    }

    return res.status(200).json({
      ok: true,
      id: savedId,
      savedToDb,
      emailSent: emailResult.sent,
      provider: emailResult.provider
    });
  } catch (err) {
    console.error('Contact API error:', err);
    return res.status(500).json({
      ok: false,
      error: 'Failed to process inquiry on server.'
    });
  }
}
