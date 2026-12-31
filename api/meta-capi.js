/**
 * Meta Conversions API endpoint for techworks.world (Vercel serverless).
 *
 * Required Vercel environment variable:
 *   META_CAPI_ACCESS_TOKEN  - generated in Meta Events Manager for pixel
 *                             1724985172541585 (Settings > Conversions API).
 *                             Never commit it to the repo or share it in chat.
 * Optional:
 *   META_PIXEL_ID           - defaults to 1724985172541585
 *   META_TEST_EVENT_CODE    - from Events Manager > Test Events, for testing
 *
 * Until the token is set this endpoint safely no-ops; the browser pixel
 * Lead event still fires on its own.
 */
import crypto from 'crypto';

const ALLOWED_EVENTS = new Set(['Lead', 'PageView', 'Contact']);

function sha256(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function hashEmail(email) {
  if (!email || typeof email !== 'string') return undefined;
  const normalized = email.trim().toLowerCase();
  return normalized.includes('@') ? sha256(normalized) : undefined;
}

function hashPhone(phone) {
  if (!phone || typeof phone !== 'string') return undefined;
  let digits = phone.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = digits.slice(1);
  // Indian numbers entered without a country code get +91 for Meta matching.
  if (digits.length === 10) digits = '91' + digits;
  return digits.length >= 11 ? sha256(digits) : undefined;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const accessToken = process.env.META_CAPI_ACCESS_TOKEN;
  if (!accessToken) {
    return res.status(200).json({ success: false, configured: false });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const eventName = ALLOWED_EVENTS.has(body.event_name) ? body.event_name : 'Lead';
    const userData = body.user_data || {};

    const forwardedFor = req.headers['x-forwarded-for'];
    const clientIp = Array.isArray(forwardedFor)
      ? forwardedFor[0]
      : (forwardedFor || '').split(',')[0].trim() || undefined;

    const event = {
      event_name: eventName,
      event_time: Math.floor(Date.now() / 1000),
      event_id: typeof body.event_id === 'string' ? body.event_id : undefined,
      action_source: 'website',
      event_source_url:
        typeof body.event_source_url === 'string'
          ? body.event_source_url
          : 'https://www.techworks.world',
      user_data: {
        em: hashEmail(userData.email) ? [hashEmail(userData.email)] : undefined,
        ph: hashPhone(userData.phone) ? [hashPhone(userData.phone)] : undefined,
        client_ip_address: clientIp,
        client_user_agent: req.headers['user-agent'] || undefined,
        fbp: typeof userData.fbp === 'string' ? userData.fbp : undefined,
        fbc: typeof userData.fbc === 'string' ? userData.fbc : undefined,
      },
      custom_data:
        body.custom_data && typeof body.custom_data === 'object'
          ? {
              content_name: String(body.custom_data.content_name || '').slice(0, 200),
              content_category: String(body.custom_data.content_category || '').slice(0, 100),
            }
          : undefined,
    };

    const pixelId = process.env.META_PIXEL_ID || '1724985172541585';
    const payload = { data: [event] };
    // TEMPORARY (31 Dec 2026): CAPI testing ke liye test code hardcode hai.
    // Testing complete hote hi ye fallback hata dena hai, warna real Lead
    // events bhi Test Events me jayenge aur optimisation me count nahi honge.
    payload.test_event_code = process.env.META_TEST_EVENT_CODE || 'TEST35769';

    const response = await fetch(
      `https://graph.facebook.com/v21.0/${pixelId}/events?access_token=${encodeURIComponent(accessToken)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }
    );

    if (!response.ok) {
      return res.status(200).json({ success: false, configured: true, upstream_status: response.status });
    }
    return res.status(200).json({ success: true, configured: true });
  } catch {
    return res.status(200).json({ success: false, configured: true });
  }
}
