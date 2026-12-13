// Business IT enquiry endpoint (Vercel serverless function).
// Sends each valid enquiry by email using Resend (https://resend.com).
// Needs these environment variables in Vercel (Project > Settings > Environment Variables):
//   RESEND_API_KEY  - API key from Resend
//   ENQUIRY_TO      - inbox that receives enquiries, e.g. support@itjunkys.com
//   ENQUIRY_FROM    - sender on a domain verified in Resend, e.g. "ITjunkys website <enquiries@itjunkys.com>"
// Until they are set, it answers 503 {error:'not_configured'} and the page tells the visitor to call instead.

const SIZES = ['Just me', '2–10', '11–25', '26–50', '51–100', '100+', 'Not sure'];
const WHEN = ['', 'As soon as possible', 'Within a month', 'In 1–3 months', 'Just exploring'];
const HELP = ['Managed IT services', 'Devices and user support', 'Network and cloud support', 'Security and continuity', 'Backup and recovery planning', 'IT planning and projects', 'Something else'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false, error: 'method' }); }

  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = null; } }
  if (!b || typeof b !== 'object') return res.status(400).json({ ok: false, error: 'invalid' });

  // Honeypot: bots fill the hidden "website" field. Pretend success, send nothing.
  if (str(b.website, 200)) return res.status(200).json({ ok: true });

  const d = {
    name: str(b.name, 120), email: str(b.email, 200), company: str(b.company, 160), phone: str(b.phone, 40),
    teamSize: str(b.teamSize, 20), timeline: str(b.timeline, 40), message: str(b.message, 3000),
    interests: Array.isArray(b.interests) ? b.interests.filter(i => HELP.includes(i)).slice(0, HELP.length) : []
  };
  const valid = d.name && EMAIL_RE.test(d.email) && d.company && SIZES.includes(d.teamSize) && WHEN.includes(d.timeline)
    && d.interests.length && d.message.length >= 10 && (!d.phone || /^[+()\d\s-]{7,20}$/.test(d.phone));
  if (!valid) return res.status(400).json({ ok: false, error: 'invalid' });

  const { RESEND_API_KEY: key, ENQUIRY_TO: to, ENQUIRY_FROM: from } = process.env;
  if (!key || !to || !from) return res.status(503).json({ ok: false, error: 'not_configured' });

  const rows = [['Name', d.name], ['Work email', d.email], ['Company', d.company], ['Phone', d.phone || '—'],
    ['People needing support', d.teamSize], ['When', d.timeline || '—'], ['Help with', d.interests.join(', ')]];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + `\n\nMessage:\n${d.message}\n`;
  const html = `<h2>New Business IT enquiry</h2><table cellpadding="6">${rows.map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join('')}</table><p><b>Message</b></p><p style="white-space:pre-wrap">${esc(d.message)}</p>`;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: to.split(',').map(s => s.trim()), reply_to: d.email, subject: `Business IT enquiry: ${d.company} (${d.teamSize})`, text, html })
    });
    if (!r.ok) { console.error('Resend error', r.status, await r.text().catch(() => '')); return res.status(502).json({ ok: false, error: 'send_failed' }); }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('Resend request failed', e && e.message);
    return res.status(502).json({ ok: false, error: 'send_failed' });
  }
};
