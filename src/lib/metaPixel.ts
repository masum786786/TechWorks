/**
 * Meta Pixel + Conversions API lead tracking for TechWorks.
 * Pixel ID: 1724985172541585 (base code + PageView live in index.html).
 * The same event_id is sent from the browser pixel and the server
 * (/api/meta-capi) so Meta deduplicates the Lead event.
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function readCookie(name: string): string | undefined {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? decodeURIComponent(match[2]) : undefined;
}

function getFbc(): string | undefined {
  const cookie = readCookie('_fbc');
  if (cookie) return cookie;
  const fbclid = new URLSearchParams(window.location.search).get('fbclid');
  return fbclid ? `fb.1.${Date.now()}.${fbclid}` : undefined;
}

function newEventId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return 'lead-' + Date.now().toString(36) + Math.random().toString(36).substring(2, 10);
}

export function trackMetaLead(params: {
  service: string;
  email: string;
  phone: string;
}): void {
  try {
    const eventId = newEventId();
    const customData = {
      content_name: params.service,
      content_category: 'Website Lead',
    };

    // Browser pixel event
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', customData, { eventID: eventId });
    }

    // Server event (Conversions API). The endpoint hashes email/phone
    // server-side and no-ops until META_CAPI_ACCESS_TOKEN is set in Vercel.
    fetch('/api/meta-capi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        event_name: 'Lead',
        event_id: eventId,
        event_source_url: window.location.href,
        user_data: {
          email: params.email,
          phone: params.phone,
          fbp: readCookie('_fbp'),
          fbc: getFbc(),
        },
        custom_data: customData,
      }),
    }).catch(() => {
      // Tracking must never break the form flow.
    });
  } catch {
    // Tracking must never break the form flow.
  }
}
