import nodemailer from 'nodemailer';
import type { ZohoDeliveryStatus } from '@/lib/mail-store';

export const DEFAULT_ZOHO_EMAIL = 'kontakt@godwhiskeys.com';

export function getZohoConfig() {
  const email = (process.env.ZOHO_EMAIL || DEFAULT_ZOHO_EMAIL).trim();
  const appPassword = (process.env.ZOHO_APP_PASSWORD || '').trim();
  const host = (process.env.ZOHO_SMTP_HOST || 'smtp.zoho.eu').trim();
  const parsedPort = Number(process.env.ZOHO_SMTP_PORT || '465');
  const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465;

  return {
    email,
    hasCredentials: appPassword.length > 0,
    appPassword,
    host,
    port,
  };
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendViaZoho(params: {
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}): Promise<{
  status: ZohoDeliveryStatus;
  messageId?: string;
  error?: string;
}> {
  const cfg = getZohoConfig();

  if (!cfg.hasCredentials) {
    return {
      status: 'queued_no_credentials',
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: cfg.host,
      port: cfg.port,
      secure: cfg.port === 465,
      auth: {
        user: cfg.email,
        pass: cfg.appPassword,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    const info = await transporter.sendMail({
      from: `"godwhiskeys" <${cfg.email}>`,
      to: cfg.email,
      replyTo: params.replyTo ? sanitizeHeaderValue(params.replyTo) : undefined,
      subject: sanitizeHeaderValue(params.subject),
      text: params.text,
      html: params.html,
    });

    return {
      status: 'sent',
      messageId: info.messageId,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'SMTP delivery failed';
    return {
      status: 'failed',
      error: message,
    };
  }
}
