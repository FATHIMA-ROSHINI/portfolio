import type { WorkReview } from '../types/portfolio';
import { PERSONAL_INFO } from '../data/portfolioData';

export interface InquiryRequest {
  name: string;
  email: string;
  inquiryType: string;
  message: string;
  timeline?: string;
  budgetTier?: string;
  referenceProject?: string;
}

export interface InquiryResponse {
  delivered: boolean;
  savedToDb: boolean;
  emailSent: boolean;
  provider?: 'web3forms' | 'backend' | 'none';
  error?: string;
}

export interface ReviewSubmitResponse {
  persistedToDb: boolean;
  emailSent: boolean;
  review: WorkReview;
}

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

function getWeb3FormsKey(): string {
  return (PERSONAL_INFO.web3formsAccessKey || '').trim();
}

/**
 * Loads public work reviews from the backend API when available.
 */
export async function fetchPublicReviews(): Promise<{
  available: boolean;
  reviews: WorkReview[];
}> {
  try {
    const res = await fetch('/api/reviews', { method: 'GET' });
    if (!res.ok) return { available: false, reviews: [] };
    const data = (await res.json()) as {
      ok?: boolean;
      configured?: boolean;
      reviews?: WorkReview[];
    };
    if (!data.ok || !data.configured || !Array.isArray(data.reviews)) {
      return { available: false, reviews: [] };
    }
    return { available: true, reviews: data.reviews };
  } catch {
    return { available: false, reviews: [] };
  }
}

/**
 * Submits a work review to /api/reviews (if available) and/or Web3Forms email delivery.
 */
export async function submitWorkReview(
  payload: Omit<WorkReview, 'id' | 'createdAt'>
): Promise<ReviewSubmitResponse> {
  let persistedToDb = false;
  let emailSent = false;
  let savedReview: WorkReview | null = null;

  try {
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      const data = (await res.json()) as { ok?: boolean; review?: WorkReview };
      if (data.ok && data.review) {
        persistedToDb = true;
        emailSent = true;
        savedReview = data.review;
      }
    }
  } catch {
    // Static host (e.g. GitHub Pages): continue to Web3Forms / local persistence
  }

  const accessKey = getWeb3FormsKey();
  if (!emailSent && accessKey) {
    try {
      const w3Res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Work Review ${payload.rating}★] ${payload.projectTitle} — ${payload.reviewerName}`,
          from_name: payload.reviewerName,
          Project: payload.projectTitle,
          Reviewer: payload.reviewerName,
          Role: payload.reviewerRole,
          Rating: `${payload.rating} / 5`,
          Focus_Area: payload.focusArea,
          Collab_Interest: payload.collabInterest ? 'Yes' : 'No',
          Review_Comment: payload.comment
        })
      });
      const w3Data = (await w3Res.json().catch(() => ({}))) as { success?: boolean };
      if (w3Res.ok && w3Data.success) {
        emailSent = true;
      }
    } catch {
      // Fall back to local persistence
    }
  }

  return {
    persistedToDb,
    emailSent,
    review: savedReview ?? {
      ...payload,
      id: `rev-${Date.now()}`,
      createdAt: new Date().toLocaleDateString()
    }
  };
}

/**
 * Submits a freelance inquiry via Web3Forms (works on GitHub Pages) or /api/contact.
 */
export async function submitProjectInquiry(
  payload: InquiryRequest
): Promise<InquiryResponse> {
  const accessKey = getWeb3FormsKey();

  if (accessKey) {
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Portfolio Lead] ${payload.inquiryType} — ${payload.name}`,
          from_name: payload.name,
          email: payload.email,
          replyto: payload.email,
          Mission_Type: payload.inquiryType,
          Timeline: payload.timeline || 'Not specified',
          Budget_Tier: payload.budgetTier || 'Not specified',
          Reference_Build: payload.referenceProject || 'General Inquiry',
          Project_Brief: payload.message
        })
      });

      const data = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };

      if (res.ok && data.success) {
        return {
          delivered: true,
          savedToDb: false,
          emailSent: true,
          provider: 'web3forms'
        };
      }
    } catch {
      // Fall through to /api/contact or manual mailto fallback
    }
  }

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      savedToDb?: boolean;
      emailSent?: boolean;
      error?: string;
    };

    if (res.ok && data.ok) {
      return {
        delivered: true,
        savedToDb: Boolean(data.savedToDb),
        emailSent: Boolean(data.emailSent),
        provider: 'backend'
      };
    }

    return {
      delivered: false,
      savedToDb: false,
      emailSent: false,
      provider: 'none',
      error: data.error
    };
  } catch {
    return {
      delivered: false,
      savedToDb: false,
      emailSent: false,
      provider: 'none'
    };
  }
}
