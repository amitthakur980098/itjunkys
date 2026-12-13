// Repair request flows (Mobile / Laptop & IT Gadgets / Home & Office) -> email (see _mail.js).
const { EMAIL_RE, str, table, handler } = require('./_mail');
const CATS = ['Mobile Phone', 'Laptop & IT Gadgets', 'Home & Office'];

module.exports = handler(b => {
  const d = { category: str(b.category, 40), name: str(b.name, 120), email: str(b.email, 200), phone: str(b.phone, 40),
    contact: str(b.contact, 20), summary: str(b.summary, 6000) };
  const digits = d.phone.replace(/\D/g, '');
  const ok = CATS.includes(d.category) && d.name && EMAIL_RE.test(d.email) && digits.length >= 10 && digits.length <= 15 && d.summary.length >= 20;
  if (!ok) return null;
  const { text, html } = table(`New repair request: ${d.category}`, [['Name', d.name], ['Email', d.email], ['Phone', d.phone],
    ['Preferred contact', d.contact || '—']], 'Request', d.summary);
  return { reply_to: d.email, subject: `Repair request (${d.category}): ${d.name}`, text, html };
});
