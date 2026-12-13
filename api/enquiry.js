// Business IT enquiry form -> email (see _mail.js for configuration).
const { EMAIL_RE, str, table, handler } = require('./_mail');
const SIZES = ['Just me', '2–10', '11–25', '26–50', '51–100', '100+', 'Not sure'];
const WHEN = ['', 'As soon as possible', 'Within a month', 'In 1–3 months', 'Just exploring'];
const HELP = ['Managed IT services', 'Devices and user support', 'Network and cloud support', 'Security and continuity', 'Backup and recovery planning', 'IT planning and projects', 'Something else'];

module.exports = handler(b => {
  const d = {
    name: str(b.name, 120), email: str(b.email, 200), company: str(b.company, 160), phone: str(b.phone, 40),
    teamSize: str(b.teamSize, 20), timeline: str(b.timeline, 40), message: str(b.message, 3000),
    interests: Array.isArray(b.interests) ? [...new Set(b.interests.filter(i => HELP.includes(i)))] : []
  };
  const ok = d.name && EMAIL_RE.test(d.email) && d.company && SIZES.includes(d.teamSize) && WHEN.includes(d.timeline)
    && d.interests.length && d.message.length >= 10 && (!d.phone || /^[+()\d\s-]{7,20}$/.test(d.phone));
  if (!ok) return null;
  const { text, html } = table('New Business IT enquiry', [['Name', d.name], ['Work email', d.email], ['Company', d.company], ['Phone', d.phone || '—'],
    ['People needing support', d.teamSize], ['When', d.timeline || '—'], ['Help with', d.interests.join(', ')]], 'Message', d.message);
  return { reply_to: d.email, subject: `Business IT enquiry: ${d.company} (${d.teamSize})`, text, html };
});
