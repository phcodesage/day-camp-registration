import { Resend } from 'resend';
import nodemailer from 'nodemailer';

let smtpTransporter = null;
function getSmtpTransporter() {
  if (smtpTransporter) return smtpTransporter;
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const secure = String(process.env.SMTP_SECURE || '').toLowerCase() === 'true' || port === 465;
  if (!host || !user || !pass) {
    throw new Error('SMTP not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS');
  }
  smtpTransporter = nodemailer.createTransport({ host, port, secure, auth: { user, pass } });
  return smtpTransporter;
}

let resend = null;
function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error('RESEND_API_KEY is not set');
  if (!resend) resend = new Resend(apiKey);
  return resend;
}

async function sendEmail({ from, to, subject, text, html, replyTo }) {
  const provider = (process.env.EMAIL_PROVIDER || '').toLowerCase();
  if (provider === 'smtp' || process.env.SMTP_HOST) {
    const transporter = getSmtpTransporter();
    const info = await transporter.sendMail({ from, to: to.join(','), subject, text, html, replyTo });
    return { data: { id: info.messageId } };
  }
  const r = await getResend().emails.send({ from, to, subject, text, html, reply_to: replyTo });
  return r;
}

export default async function handler(req, res) {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST,OPTIONS'
  };

  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', corsHeaders['Access-Control-Allow-Origin']);
    res.setHeader('Access-Control-Allow-Headers', corsHeaders['Access-Control-Allow-Headers']);
    res.setHeader('Access-Control-Allow-Methods', corsHeaders['Access-Control-Allow-Methods']);
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Access-Control-Allow-Origin', corsHeaders['Access-Control-Allow-Origin']);
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const { form = {} } = req.body || {};

    // Compose From: prefer FROM_EMAIL, fallback to SMTP_USER for Gmail SMTP
    const from = process.env.FROM_EMAIL || process.env.SMTP_USER || 'no-reply@example.com';

    // Admin recipients: include ADMIN_EMAIL from env (comma-separated allowed) plus defaults
    const adminEnv = String(process.env.ADMIN_EMAIL || '')
      .split(',')
      .map(e => e.trim())
      .filter(Boolean);
    const adminDefaults = [
      'Info@exceedlearningcenterny.com',
      'olganyc21@gmail.com',
      'phcodesage@gmail.com',
    ];
    // Deduplicate while preserving order
    const adminRecipients = Array.from(new Set([...adminEnv, ...adminDefaults]));

    const subject = `New Teens & Adults Registration - ${form?.parentInfo?.name || 'Registrant'}`;

    const selectedPrograms = Array.isArray(form?.programs) ? form.programs : [];
    const lines = [
      `Name: ${form?.parentInfo?.name || ''}`,
      `Email: ${form?.parentInfo?.email || ''}`,
      `Phone: ${form?.parentInfo?.phone || ''}`,
      '',
      `Selected Programs:`,
      ...(selectedPrograms.length ? selectedPrograms : ['None selected']).map((p, i) => `  - ${p}`),
      '',
      `Comments: ${form?.additionalInfo?.specialRequests || 'None'}`,
    ];

    const text = lines.join('\n');
    const html = `<pre style="font: 14px/1.5 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace; white-space: pre-wrap;">${
      lines.map(l => String(l).replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')
    }</pre>`;

    if (!from) {
      res.setHeader('Access-Control-Allow-Origin', corsHeaders['Access-Control-Allow-Origin']);
      return res.status(500).json({ ok: false, error: 'FROM_EMAIL/SMTP_USER not set in environment' });
    }
    const provider = (process.env.EMAIL_PROVIDER || '').toLowerCase();
    if (provider !== 'smtp' && !process.env.RESEND_API_KEY) {
      res.setHeader('Access-Control-Allow-Origin', corsHeaders['Access-Control-Allow-Origin']);
      return res.status(500).json({ ok: false, error: 'RESEND_API_KEY not set in environment' });
    }

    // Add Reply-To so admins can respond to the registrant directly
    const replyTo = form?.parentInfo?.email || undefined;

    const adminSend = await sendEmail({ from, to: adminRecipients, subject, text, html, replyTo });
    // If using SMTP directly, set replyTo via transporter-level headers in future enhancement
    if (adminSend.error) throw new Error(JSON.stringify(adminSend.error));

    const parentEmail = form?.parentInfo?.email;
    if (parentEmail) {
      const clientText = 'Thank you for registering! We have received your submission.';
      const clientHtml = `<p>Thank you for registering! We have received your submission.</p>`;
      await sendEmail({ from, to: [parentEmail], subject: 'We received your registration', text: clientText, html: clientHtml });
    }

    res.setHeader('Access-Control-Allow-Origin', corsHeaders['Access-Control-Allow-Origin']);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('send-email error', err);
    res.setHeader('Access-Control-Allow-Origin', '*');
    return res.status(500).json({ ok: false, error: err?.message || 'unknown error' });
  }
}
