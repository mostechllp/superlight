import emailjs from '@emailjs/browser';

export const EMAILJS_CONFIG = {
  serviceId: (import.meta.env.VITE_EMAILJS_SERVICE_ID || '').trim(),
  templateId: (import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '').trim(),
  publicKey: (import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '').trim()
};

const PLACEHOLDER_PREFIX = 'your_';

export function isEmailJsConfigured() {
  const { serviceId, templateId, publicKey } = EMAILJS_CONFIG;
  return Boolean(
    serviceId &&
    templateId &&
    publicKey &&
    !serviceId.startsWith(PLACEHOLDER_PREFIX) &&
    !templateId.startsWith(PLACEHOLDER_PREFIX) &&
    !publicKey.startsWith(PLACEHOLDER_PREFIX)
  );
}

/**
 * Send a contact form inquiry via EmailJS.
 * Returns { sent: true } on success or { sent: false, skipped: true } when env vars are unset.
 */
export async function sendContactEmail({ name, email, phone, subject, message, toEmail }) {
  if (!isEmailJsConfigured()) {
    return { sent: false, skipped: true };
  }

  const cleanSubject = subject || 'General Inquiry';
  const templateParams = {
    from_name: name,
    from_email: email,
    reply_to: email,
    phone: phone || 'Not provided',
    subject: cleanSubject,
    message,
    to_email: toEmail || 'sales1@superlight.ae',
    // Common template aliases
    name,
    email,
    title: cleanSubject
  };

  const response = await emailjs.send(
    EMAILJS_CONFIG.serviceId,
    EMAILJS_CONFIG.templateId,
    templateParams,
    { publicKey: EMAILJS_CONFIG.publicKey }
  );

  return {
    sent: true,
    status: response.status,
    text: response.text
  };
}
