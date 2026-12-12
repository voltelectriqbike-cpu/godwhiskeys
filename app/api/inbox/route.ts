import { NextRequest, NextResponse } from 'next/server';
import {
  markInboxMessageRead,
  readInboxMessages,
  verifyInboxSessionToken,
} from '@/lib/mail-store';

export async function GET(req: NextRequest) {
  if (!verifyInboxSessionToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const messages = readInboxMessages();
  const unreadCount = messages.filter((m) => !m.read).length;

  return NextResponse.json({ messages, unreadCount });
}

export async function PATCH(req: NextRequest) {
  if (!verifyInboxSessionToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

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
  const id = typeof body.id === 'string' ? body.id : undefined;
  const markAllRead = body.markAllRead === true;

  const messages = markInboxMessageRead({ id, markAllRead });
  const unreadCount = messages.filter((m) => !m.read).length;

  return NextResponse.json({ messages, unreadCount });
}
