import type { WorkReview } from '../types/portfolio';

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
  error?: string;
}

export interface ReviewSubmitResponse {
  persistedToDb: boolean;
  review: WorkReview;
}

/**
 * Loads public work reviews from the Vercel + Supabase backend when available.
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
 * Submits a work review to /api/reviews; returns local review object if API is offline.
 */
export async function submitWorkReview(
  payload: Omit<WorkReview, 'id' | 'createdAt'>
): Promise<ReviewSubmitResponse> {
  try {
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      const data = (await res.json()) as { ok?: boolean; review?: WorkReview };
      if (data.ok && data.review) {
        return { persistedToDb: true, review: data.review };
      }
    }
  } catch {
    // Fall back to local persistence when running outside Vercel backend
  }

  return {
    persistedToDb: false,
    review: {
      ...payload,
      id: `rev-${Date.now()}`,
      createdAt: new Date().toLocaleDateString()
    }
  };
}

/**
 * Submits a freelance inquiry or collaboration brief to /api/contact.
 */
export async function submitProjectInquiry(
  payload: InquiryRequest
): Promise<InquiryResponse> {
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
        emailSent: Boolean(data.emailSent)
      };
    }

    return {
      delivered: false,
      savedToDb: false,
      emailSent: false,
      error: data.error
    };
  } catch {
    return {
      delivered: false,
      savedToDb: false,
      emailSent: false
    };
  }
}
