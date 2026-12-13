// Shared helpers for the form endpoints. Files starting with "_" are not deployed as routes by Vercel.
// Environment variables (Vercel > Project > Settings > Environment Variables):
//   RESEND_API_KEY - API key from resend.com
//   FORMS_TO       - inbox(es) for all forms, comma separated (falls back to ENQUIRY_TO)
//   FORMS_FROM     - sender, e.g. "ITjunkys website <onboarding@resend.dev>" or an address on a domain verified in Resend
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function body(req) {
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = null; } }
  return b && typeof b === 'object' ? b : null;
}

function config() {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.FORMS_TO || process.env.ENQUIRY_TO;
  const from = process.env.FORMS_FROM || process.env.ENQUIRY_FROM;
  return key && to && from ? { key, to: to.split(',').map(s => s.trim()).filter(Boolean), from } : null;
}

function table(title, rows, longLabel, longText) {
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + (longText ? `\n\n${longLabel}:\n${longText}\n` : '\n');
  const html = `<h2 style="font-family:sans-serif">${esc(title)}</h2><table cellpadding="6" style="font-family:sans-serif;font-size:14px">${rows.map(([k, v]) => `<tr><td valign="top"><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join('')}</table>` +
    (longText ? `<p style="font-family:sans-serif"><b>${esc(longLabel)}</b></p><pre style="white-space:pre-wrap;font-family:sans-serif;font-size:14px">${esc(longText)}</pre>` : '');
  return { text, html };
}

async function send(cfg, msg) {
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${cfg.key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: cfg.from, to: cfg.to, ...msg })
    });
    if (!r.ok) { console.error('Resend error', r.status, await r.text().catch(() => '')); return false; }
    return true;
  } catch (e) { console.error('Resend request failed', e && e.message); return false; }
}

// Wraps a handler: POST only, JSON body, honeypot, config check, consistent JSON replies.
function handler(build) {
  return async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false, error: 'method' }); }
    const b = body(req);
    if (!b) return res.status(400).json({ ok: false, error: 'invalid' });
    if (str(b.website, 200)) return res.status(200).json({ ok: true }); // honeypot: bots fill the hidden field
    const msg = build(b);
    if (!msg) return res.status(400).json({ ok: false, error: 'invalid' });
    const cfg = config();
    if (!cfg) return res.status(503).json({ ok: false, error: 'not_configured' });
    return (await send(cfg, msg)) ? res.status(200).json({ ok: true }) : res.status(502).json({ ok: false, error: 'send_failed' });
  };
}

module.exports = { EMAIL_RE, str, esc, table, handler };
