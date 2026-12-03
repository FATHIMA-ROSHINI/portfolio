import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getSupabaseAdmin } from './_lib/supabase.js';
import { escapeHtml, sendNotificationEmail } from './_lib/mailer.js';

interface DbReviewRow {
  id: string;
  project_id: string;
  project_title: string;
  reviewer_name: string;
  reviewer_role: string;
  rating: number;
  focus_area: string;
  comment: string;
  collab_interest: boolean;
  created_at: string;
}

function mapReviewRow(row: DbReviewRow) {
  return {
    id: row.id,
    projectId: row.project_id,
    projectTitle: row.project_title,
    reviewerName: row.reviewer_name,
    reviewerRole: row.reviewer_role,
    rating: row.rating,
    focusArea: row.focus_area,
    comment: row.comment,
    collabInterest: row.collab_interest,
    createdAt: new Date(row.created_at).toLocaleDateString()
  };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const supabase = getSupabaseAdmin();

  if (req.method === 'GET') {
    if (!supabase) {
      return res.status(200).json({ ok: true, configured: false, reviews: [] });
    }

    const { data, error } = await supabase
      .from('work_reviews')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      console.error('Supabase fetch reviews error:', error);
      return res.status(500).json({ ok: false, error: 'Failed to load reviews.' });
    }

    return res.status(200).json({
      ok: true,
      configured: true,
      reviews: (data as DbReviewRow[]).map(mapReviewRow)
    });
  }

  if (req.method === 'POST') {
    try {
      const body = (req.body || {}) as Record<string, unknown>;
      const projectId = String(body.projectId || '').trim().slice(0, 80);
      const projectTitle = String(body.projectTitle || '').trim().slice(0, 160);
      const reviewerName = String(body.reviewerName || '').trim().slice(0, 100);
      const reviewerRole = String(body.reviewerRole || 'Client / Collaborator').trim().slice(0, 100);
      const ratingNum = Math.min(5, Math.max(1, Number(body.rating) || 5));
      const focusArea = String(body.focusArea || 'UI/UX & 3D').trim().slice(0, 60);
      const comment = String(body.comment || '').trim().slice(0, 2000);
      const collabInterest = Boolean(body.collabInterest);

      if (!projectId || !projectTitle || !reviewerName || !comment) {
        return res.status(400).json({
          ok: false,
          error: 'Project, reviewer name, and comment are required.'
        });
      }

      if (!supabase) {
        return res.status(503).json({
          ok: false,
          error: 'Supabase database is not configured yet.'
        });
      }

      const { data, error } = await supabase
        .from('work_reviews')
        .insert({
          project_id: projectId,
          project_title: projectTitle,
          reviewer_name: reviewerName,
          reviewer_role: reviewerRole,
          rating: ratingNum,
          focus_area: focusArea,
          comment,
          collab_interest: collabInterest
        })
        .select('*')
        .single();

      if (error) {
        console.error('Supabase insert review error:', error);
        return res.status(500).json({ ok: false, error: 'Could not save review.' });
      }

      try {
        await sendNotificationEmail({
          subject: `[Work Review ${ratingNum}★] ${projectTitle} — ${reviewerName}`,
          text: `New work review on "${projectTitle}" (${ratingNum}/5 • ${focusArea}) by ${reviewerName} (${reviewerRole}):\n\n${comment}\n\nCollab Interest: ${collabInterest ? 'Yes' : 'No'}`,
          html: `
            <div style="font-family:Inter,Arial,sans-serif;background:#030303;color:#ffffff;padding:24px;border:1px solid #f5c542;border-radius:12px;max-width:600px;">
              <div style="font-size:11px;letter-spacing:2px;color:#f5c542;text-transform:uppercase;margin-bottom:8px;">
                NEW PUBLIC WORK REVIEW
              </div>
              <h2 style="margin:0 0 12px;color:#ffffff;">${escapeHtml(projectTitle)} — ${ratingNum}/5 ★</h2>
              <p style="margin:6px 0;color:#d4d4d8;"><strong>Reviewer:</strong> ${escapeHtml(reviewerName)} (${escapeHtml(reviewerRole)})</p>
              <p style="margin:6px 0;color:#d4d4d8;"><strong>Focus:</strong> ${escapeHtml(focusArea)} • <strong>Collab Interest:</strong> ${collabInterest ? 'Yes' : 'No'}</p>
              <div style="margin-top:14px;padding:14px;background:#0a0a0a;border:1px solid #3f3f46;border-radius:8px;color:#ffffff;">
                ${escapeHtml(comment)}
              </div>
            </div>
          `
        });
      } catch (mailErr) {
        console.warn('Review saved to DB, email notify failed:', mailErr);
      }

      return res.status(201).json({
        ok: true,
        review: mapReviewRow(data as DbReviewRow)
      });
    } catch (err) {
      console.error('Reviews API error:', err);
      return res.status(500).json({ ok: false, error: 'Failed to submit review.' });
    }
  }

  return res.status(405).json({ ok: false, error: 'Method not allowed' });
}
