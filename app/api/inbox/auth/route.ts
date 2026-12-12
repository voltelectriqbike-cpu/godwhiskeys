import { NextRequest, NextResponse } from 'next/server';
import {
  claimAdminPasscode,
  getAdminAuthStatus,
  signInboxSessionToken,
  verifyAdminPasscode,
} from '@/lib/mail-store';
import { getZohoConfig } from '@/lib/zoho-mailer';

export async function GET() {
  const authStatus = getAdminAuthStatus();
  const zohoCfg = getZohoConfig();

  return NextResponse.json({
    configuredViaEnv: authStatus.configuredViaEnv,
    claimed: authStatus.claimed,
    zohoConfigured: zohoCfg.hasCredentials,
    zohoEmail: zohoCfg.email,
  });
}

export async function POST(req: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  if (!rawBody || typeof rawBody !== 'object') {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const body = rawBody as Record<string, unknown>;
  const action = body.action === 'claim' ? 'claim' : 'login';
  const passcode = typeof body.passcode === 'string' ? body.passcode : '';

  if (action === 'claim') {
    if (passcode.trim().length < 6) {
      return NextResponse.json(
        { error: 'Passcode must be at least 6 characters.' },
        { status: 400 }
      );
    }
    const ok = claimAdminPasscode(passcode);
    if (!ok) {
      return NextResponse.json(
        { error: 'Inbox passcode is already configured.' },
        { status: 409 }
      );
    }
    const token = signInboxSessionToken();
    return NextResponse.json({ ok: true, token });
  }

  if (!verifyAdminPasscode(passcode)) {
    return NextResponse.json({ error: 'Invalid passcode.' }, { status: 401 });
  }

  const token = signInboxSessionToken();
  return NextResponse.json({ ok: true, token });
}
