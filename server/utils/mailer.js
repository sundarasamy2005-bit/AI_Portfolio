const nodemailer = require('nodemailer');

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

let cachedTransporter = null;

const getTransporter = () => {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) return null;

  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass },
    });
  }
  return cachedTransporter;
};

/**
 * Sends a Gmail notification when a customer submits the contact form.
 * Never throws so database saves succeed even if SMTP is unconfigured or offline.
 */
const sendContactNotification = async ({ name, email, phone, subject, message }) => {
  const transporter = getTransporter();
  if (!transporter) {
    console.info('Gmail notification skipped: set GMAIL_USER and GMAIL_APP_PASSWORD in server/.env');
    return { sent: false, skipped: true };
  }

  const recipient = process.env.NOTIFY_EMAIL || process.env.GMAIL_USER;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone || 'Not provided');
  const safeSubject = escapeHtml(subject || `New Portfolio Inquiry from ${name}`);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br/>');

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      to: recipient,
      replyTo: email,
      subject: `Portfolio Contact: ${subject || name}`,
      text: [
        `New customer message from your portfolio:`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || 'Not provided'}`,
        `Subject: ${subject || 'N/A'}`,
        ``,
        `Message:`,
        message,
      ].join('\n'),
      html: `
        <div style="font-family:Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto;background:#0b132b;color:#f8fafc;border-radius:16px;padding:24px;border:1px solid #1e3a8a;">
          <h2 style="margin:0 0 12px;color:#38bdf8;">New Customer Contact Message</h2>
          <p style="margin:0 0 16px;color:#cbd5e1;font-size:14px;">Someone submitted the contact form on your portfolio:</p>
          <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:16px;">
            <tr><td style="padding:6px 0;color:#94a3b8;width:90px;"><strong>Name:</strong></td><td style="padding:6px 0;color:#ffffff;">${safeName}</td></tr>
            <tr><td style="padding:6px 0;color:#94a3b8;"><strong>Email:</strong></td><td style="padding:6px 0;"><a href="mailto:${safeEmail}" style="color:#38bdf8;">${safeEmail}</a></td></tr>
            <tr><td style="padding:6px 0;color:#94a3b8;"><strong>Phone:</strong></td><td style="padding:6px 0;color:#ffffff;">${safePhone}</td></tr>
            <tr><td style="padding:6px 0;color:#94a3b8;"><strong>Subject:</strong></td><td style="padding:6px 0;color:#ffffff;">${safeSubject}</td></tr>
          </table>
          <div style="background:#0f172a;border:1px solid #334155;border-radius:10px;padding:14px;color:#e2e8f0;line-height:1.6;">
            ${safeMessage}
          </div>
          <p style="margin:16px 0 0;color:#64748b;font-size:12px;">Reply directly to this email to respond to ${safeName}.</p>
        </div>
      `,
    });
    return { sent: true };
  } catch (err) {
    console.error('Failed to send Gmail notification:', err.message);
    return { sent: false, error: err.message };
  }
};

module.exports = { sendContactNotification };
