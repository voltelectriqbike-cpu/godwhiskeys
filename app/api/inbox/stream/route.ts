import { NextRequest, NextResponse } from 'next/server';
import {
  getMailEmitter,
  verifyInboxSessionToken,
  type InboxMessage,
} from '@/lib/mail-store';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  if (!verifyInboxSessionToken(req.headers.get('authorization'))) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const encoder = new TextEncoder();
  const emitter = getMailEmitter();

  const stream = new ReadableStream({
    start(controller) {
      let closed = false;

      const sendEvent = (eventName: string, data: unknown) => {
        if (closed) return;
        try {
          controller.enqueue(
            encoder.encode(`event: ${eventName}\ndata: ${JSON.stringify(data)}\n\n`)
          );
        } catch {
          closed = true;
        }
      };

      const onNewMail = (message: InboxMessage) => {
        sendEvent('new-mail', message);
      };

      emitter.on('new-mail', onNewMail);
      sendEvent('ready', { connected: true });

      const heartbeat = setInterval(() => {
        if (closed) return;
        try {
          controller.enqueue(encoder.encode(': heartbeat\n\n'));
        } catch {
          closed = true;
        }
      }, 25000);

      req.signal.addEventListener('abort', () => {
        closed = true;
        clearInterval(heartbeat);
        emitter.off('new-mail', onNewMail);
        try {
          controller.close();
        } catch {
          // Stream already closed
        }
      });
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    },
  });
}
