'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { InboxMessage } from '@/lib/mail-store';

export interface InboxAuthStatus {
  configuredViaEnv: boolean;
  claimed: boolean;
  zohoConfigured: boolean;
  zohoEmail: string;
}

interface InboxContextValue {
  isOpen: boolean;
  isUnlocked: boolean;
  authStatus: InboxAuthStatus | null;
  messages: InboxMessage[];
  unreadCount: number;
  streamConnected: boolean;
  latestNotification: InboxMessage | null;
  openInbox: () => void;
  closeInbox: () => void;
  refreshAuthStatus: () => Promise<void>;
  authenticate: (action: 'claim' | 'login', passcode: string) => Promise<{ ok: boolean; error?: string }>;
  lockInbox: () => void;
  refreshMessages: () => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  dismissNotification: () => void;
}

const InboxContext = createContext<InboxContextValue | undefined>(undefined);

export function InboxProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<InboxAuthStatus | null>(null);
  const [messages, setMessages] = useState<InboxMessage[]>([]);
  const [streamConnected, setStreamConnected] = useState(false);
  const [latestNotification, setLatestNotification] = useState<InboxMessage | null>(null);

  const refreshAuthStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/inbox/auth', { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as InboxAuthStatus;
      setAuthStatus(data);
    } catch {
      // Ignore transient network errors
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/inbox/auth', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: InboxAuthStatus | null) => {
        if (active && data) {
          setAuthStatus(data);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const refreshMessages = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch('/api/inbox', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      if (res.status === 401) {
        setToken(null);
        setMessages([]);
        return;
      }
      if (!res.ok) return;
      const data = (await res.json()) as { messages?: InboxMessage[] };
      if (Array.isArray(data.messages)) {
        setMessages(data.messages);
      }
    } catch {
      // Ignore transient errors
    }
  }, [token]);

  useEffect(() => {
    if (!token) return;

    const controller = new AbortController();
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    let active = true;

    const loadInitial = async () => {
      try {
        const res = await fetch('/api/inbox', {
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
          signal: controller.signal,
        });
        if (res.status === 401 && active) {
          setToken(null);
          setMessages([]);
          return;
        }
        if (res.ok && active) {
          const data = (await res.json()) as { messages?: InboxMessage[] };
          if (Array.isArray(data.messages)) {
            setMessages(data.messages);
          }
        }
      } catch {
        // Aborted or transient
      }
    };

    const connectStream = async () => {
      try {
        const res = await fetch('/api/inbox/stream', {
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
          signal: controller.signal,
        });

        if (res.status === 401 && active) {
          setToken(null);
          setStreamConnected(false);
          return;
        }

        if (!res.ok || !res.body) {
          if (active) setStreamConnected(false);
          return;
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (active) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const blocks = buffer.split('\n\n');
          buffer = blocks.pop() ?? '';

          for (const block of blocks) {
            const lines = block.split('\n');
            let eventName = 'message';
            let dataPayload = '';

            for (const line of lines) {
              if (line.startsWith('event:')) {
                eventName = line.slice('event:'.length).trim();
              } else if (line.startsWith('data:')) {
                dataPayload += line.slice('data:'.length).trim();
              }
            }

            if (eventName === 'ready') {
              setStreamConnected(true);
            } else if (eventName === 'new-mail' && dataPayload) {
              try {
                const incoming = JSON.parse(dataPayload) as InboxMessage;
                setMessages((prev) => {
                  if (prev.some((item) => item.id === incoming.id)) {
                    return prev;
                  }
                  return [incoming, ...prev];
                });
                setLatestNotification(incoming);
              } catch {
                // Ignore malformed event payload
              }
            }
          }
        }
      } catch {
        if (!active || controller.signal.aborted) return;
        setStreamConnected(false);
        reconnectTimer = setTimeout(() => {
          if (active && !controller.signal.aborted) {
            void connectStream();
          }
        }, 4000);
      }
    };

    void loadInitial();
    void connectStream();

    return () => {
      active = false;
      if (reconnectTimer) clearTimeout(reconnectTimer);
      controller.abort();
      setStreamConnected(false);
    };
  }, [token]);

  const authenticate = useCallback(
    async (action: 'claim' | 'login', passcode: string) => {
      try {
        const res = await fetch('/api/inbox/auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action, passcode }),
        });
        const data = (await res.json()) as { ok?: boolean; token?: string; error?: string };
        if (!res.ok || !data.token) {
          return { ok: false, error: data.error || 'Authentication failed.' };
        }
        setToken(data.token);
        await refreshAuthStatus();
        return { ok: true };
      } catch {
        return { ok: false, error: 'Network error.' };
      }
    },
    [refreshAuthStatus]
  );

  const lockInbox = useCallback(() => {
    setToken(null);
    setMessages([]);
    setStreamConnected(false);
    setLatestNotification(null);
  }, []);

  const markAsRead = useCallback(
    async (id: string) => {
      if (!token) return;
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, read: true } : m)));
      try {
        const res = await fetch('/api/inbox', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ id }),
        });
        if (res.ok) {
          const data = (await res.json()) as { messages?: InboxMessage[] };
          if (Array.isArray(data.messages)) {
            setMessages(data.messages);
          }
        }
      } catch {
        // Optimistic update already applied
      }
    },
    [token]
  );

  const markAllAsRead = useCallback(async () => {
    if (!token) return;
    setMessages((prev) => prev.map((m) => ({ ...m, read: true })));
    try {
      const res = await fetch('/api/inbox', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ markAllRead: true }),
      });
      if (res.ok) {
        const data = (await res.json()) as { messages?: InboxMessage[] };
        if (Array.isArray(data.messages)) {
          setMessages(data.messages);
        }
      }
    } catch {
      // Optimistic update already applied
    }
  }, [token]);

  const openInbox = useCallback(() => {
    setIsOpen(true);
    setLatestNotification(null);
    void refreshAuthStatus();
  }, [refreshAuthStatus]);

  const closeInbox = useCallback(() => {
    setIsOpen(false);
  }, []);

  const dismissNotification = useCallback(() => {
    setLatestNotification(null);
  }, []);

  const unreadCount = useMemo(
    () => messages.reduce((sum, item) => sum + (item.read ? 0 : 1), 0),
    [messages]
  );

  return (
    <InboxContext.Provider
      value={{
        isOpen,
        isUnlocked: Boolean(token),
        authStatus,
        messages,
        unreadCount,
        streamConnected,
        latestNotification,
        openInbox,
        closeInbox,
        refreshAuthStatus,
        authenticate,
        lockInbox,
        refreshMessages,
        markAsRead,
        markAllAsRead,
        dismissNotification,
      }}
    >
      {children}
    </InboxContext.Provider>
  );
}

export function useInbox() {
  const ctx = useContext(InboxContext);
  if (!ctx) {
    throw new Error('useInbox must be used inside InboxProvider');
  }
  return ctx;
}
