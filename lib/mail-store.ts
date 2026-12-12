import crypto from 'node:crypto';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export type ZohoDeliveryStatus = 'sent' | 'queued_no_credentials' | 'failed';

export interface InboxOrderItem {
  name: string;
  quantity: number;
  volumeMl: number;
  lineTotalFormatted: string;
}

export interface InboxMessage {
  id: string;
  type: 'contact' | 'order';
  to: string;
  fromName: string;
  fromEmail?: string;
  phone?: string;
  subject: string;
  bodyText: string;
  orderNumber?: string;
  deliveryMethod?: string;
  city?: string;
  currency?: 'PLN' | 'GBP';
  totalFormatted?: string;
  items?: InboxOrderItem[];
  zohoStatus: ZohoDeliveryStatus;
  zohoMessageId?: string;
  zohoError?: string;
  createdAt: string;
  read: boolean;
}

interface AdminCredentialRecord {
  salt: string;
  hash: string;
  claimedAt: string;
}

interface MailStoreGlobal {
  emitter?: EventEmitter;
  sessionSecret?: Buffer;
}

const g = globalThis as typeof globalThis & { __godwhiskeysMail?: MailStoreGlobal };
if (!g.__godwhiskeysMail) {
  g.__godwhiskeysMail = {};
}

export function getMailEmitter(): EventEmitter {
  if (!g.__godwhiskeysMail!.emitter) {
    const emitter = new EventEmitter();
    emitter.setMaxListeners(50);
    g.__godwhiskeysMail!.emitter = emitter;
  }
  return g.__godwhiskeysMail!.emitter;
}

function getDataDir(): string {
  return path.resolve(os.tmpdir(), 'godwhiskeys-mail');
}

function resolveSafeDataPath(fileName: string): string {
  const baseDir = getDataDir();
  const safeName = path.basename(fileName);
  const resolved = path.resolve(baseDir, safeName);
  if (!resolved.startsWith(baseDir + path.sep)) {
    throw new Error('Invalid storage path');
  }
  if (!fs.existsSync(baseDir)) {
    fs.mkdirSync(baseDir, { recursive: true, mode: 0o700 });
  }
  return resolved;
}

function getInboxFilePath(): string {
  return resolveSafeDataPath('inbox-messages.json');
}

function getAdminFilePath(): string {
  return resolveSafeDataPath('inbox-admin.json');
}

export function readInboxMessages(): InboxMessage[] {
  try {
    const filePath = getInboxFilePath();
    if (!fs.existsSync(filePath)) {
      return [];
    }
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as InboxMessage[]) : [];
  } catch {
    return [];
  }
}

function writeInboxMessages(messages: InboxMessage[]): void {
  const filePath = getInboxFilePath();
  fs.writeFileSync(filePath, JSON.stringify(messages.slice(0, 200), null, 2), {
    encoding: 'utf8',
    mode: 0o600,
  });
}

export function appendInboxMessage(message: InboxMessage): InboxMessage {
  const existing = readInboxMessages();
  const next = [message, ...existing];
  writeInboxMessages(next);
  getMailEmitter().emit('new-mail', message);
  return message;
}

export function markInboxMessageRead(options: { id?: string; markAllRead?: boolean }): InboxMessage[] {
  const existing = readInboxMessages();
  const next = existing.map((msg) => {
    if (options.markAllRead || (options.id && msg.id === options.id)) {
      return { ...msg, read: true };
    }
    return msg;
  });
  writeInboxMessages(next);
  return next;
}

function getSessionSecret(): Buffer {
  const envSecret = process.env.SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return crypto.createHash('sha256').update(envSecret).digest();
  }
  if (!g.__godwhiskeysMail!.sessionSecret) {
    g.__godwhiskeysMail!.sessionSecret = crypto.randomBytes(32);
  }
  return g.__godwhiskeysMail!.sessionSecret;
}

function readAdminRecord(): AdminCredentialRecord | null {
  try {
    const filePath = getAdminFilePath();
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw) as AdminCredentialRecord;
    if (parsed && typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function getAdminAuthStatus() {
  const envPasscode = process.env.ADMIN_INBOX_PASSCODE?.trim();
  const configuredViaEnv = Boolean(envPasscode && envPasscode.length > 0);
  const record = readAdminRecord();
  return {
    configuredViaEnv,
    claimed: configuredViaEnv || Boolean(record),
  };
}

export function claimAdminPasscode(passcode: string): boolean {
  const trimmed = passcode.trim();
  if (trimmed.length < 6 || trimmed.length > 128) {
    return false;
  }
  const status = getAdminAuthStatus();
  if (status.configuredViaEnv || status.claimed) {
    return false;
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(trimmed, salt, 64).toString('hex');
  const filePath = getAdminFilePath();
  fs.writeFileSync(
    filePath,
    JSON.stringify({ salt, hash, claimedAt: new Date().toISOString() }, null, 2),
    { encoding: 'utf8', mode: 0o600, flag: 'wx' }
  );
  return true;
}

export function verifyAdminPasscode(passcode: string): boolean {
  const trimmed = passcode.trim();
  if (!trimmed) return false;

  const envPasscode = process.env.ADMIN_INBOX_PASSCODE?.trim();
  if (envPasscode && envPasscode.length > 0) {
    const a = crypto.createHash('sha256').update(trimmed).digest();
    const b = crypto.createHash('sha256').update(envPasscode).digest();
    return crypto.timingSafeEqual(a, b);
  }

  const record = readAdminRecord();
  if (!record) return false;

  const derived = crypto.scryptSync(trimmed, record.salt, 64);
  const stored = Buffer.from(record.hash, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

export function signInboxSessionToken(): string {
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    sub: 'inbox-admin',
    iat: now,
    exp: now + 60 * 60 * 24,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${sig}`;
}

export function verifyInboxSessionToken(authHeader: string | null): boolean {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return false;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [encodedPayload, signature] = parts;
  if (!encodedPayload || !signature) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(encodedPayload)
    .digest('base64url');

  const sigBuf = Buffer.from(signature);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }

  try {
    const payload = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8')) as {
      sub?: string;
      exp?: number;
    };
    if (payload.sub !== 'inbox-admin') return false;
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) return false;
    return true;
  } catch {
    return false;
  }
}
