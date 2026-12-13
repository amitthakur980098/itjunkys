// Job applications with CV attachment -> email (see _mail.js). CV: PDF/DOC/DOCX up to 3 MB.
const { EMAIL_RE, str, table, handler } = require('./_mail');
const TYPES = { pdf: 'application/pdf', doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' };
const MAX = 3 * 1024 * 1024;

module.exports = handler(b => {
  const d = { role: str(b.role, 80), name: str(b.name, 120), email: str(b.email, 200), phone: str(b.phone, 40), link: str(b.link, 300), note: str(b.note, 4000) };
  const digits = d.phone.replace(/\D/g, '');
  if (!d.role || !d.name || !EMAIL_RE.test(d.email) || digits.length < 10 || digits.length > 15 || d.note.length < 20) return null;
  if (d.link && !/^https?:\/\/\S+$/i.test(d.link)) return null;
  const cv = b.cv && typeof b.cv === 'object' ? b.cv : null;
  const fname = cv ? str(cv.name, 150).replace(/[^\w .()-]/g, '_') : '';
  const ext = (fname.match(/\.(pdf|docx?)$/i) || [])[1];
  const data = cv && typeof cv.data === 'string' ? cv.data.replace(/\s/g, '') : '';
  if (!ext || !data || !/^[A-Za-z0-9+/]+=*$/.test(data)) return null;
  const bytes = Buffer.from(data, 'base64');
  if (!bytes.length || bytes.length > MAX) return null;
  const e = ext.toLowerCase();
  if (e === 'pdf' && bytes.subarray(0, 4).toString() !== '%PDF') return null;
  if (e === 'docx' && !(bytes[0] === 0x50 && bytes[1] === 0x4b)) return null;
  if (e === 'doc' && !(bytes[0] === 0xd0 && bytes[1] === 0xcf)) return null;
  const { text, html } = table(`Job application: ${d.role}`, [['Role', d.role], ['Name', d.name], ['Email', d.email], ['Phone', d.phone],
    ['LinkedIn or portfolio', d.link || '—'], ['CV', `${fname} (attached)`]], 'Why they’d be great for this role', d.note);
  return { reply_to: d.email, subject: `Job application: ${d.role} – ${d.name}`, text, html,
    attachments: [{ filename: fname, content: bytes.toString('base64'), content_type: TYPES[e] }] };
});
