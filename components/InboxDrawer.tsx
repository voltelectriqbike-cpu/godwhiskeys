'use client';

import { useState } from 'react';
import {
  AlertCircle,
  CheckCheck,
  CheckCircle2,
  Clock,
  Inbox,
  Lock,
  Mail,
  RefreshCw,
  ShoppingBag,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useInbox } from '@/components/InboxContext';
import { useLanguage } from '@/components/LanguageContext';

type InboxFilter = 'all' | 'contact' | 'order';

export function InboxDrawer() {
  const { t, locale } = useLanguage();
  const {
    isOpen,
    isUnlocked,
    authStatus,
    messages,
    unreadCount,
    streamConnected,
    latestNotification,
    openInbox,
    closeInbox,
    authenticate,
    lockInbox,
    refreshMessages,
    markAsRead,
    markAllAsRead,
    dismissNotification,
  } = useInbox();

  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [submittingAuth, setSubmittingAuth] = useState(false);
  const [filter, setFilter] = useState<InboxFilter>('all');

  const needsSetup = Boolean(authStatus && !authStatus.claimed && !authStatus.configuredViaEnv);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setSubmittingAuth(true);

    const action = needsSetup ? 'claim' : 'login';
    const result = await authenticate(action, passcode);
    setSubmittingAuth(false);

    if (!result.ok) {
      setAuthError(result.error || 'Authentication failed.');
      return;
    }

    setPasscode('');
  };

  const filteredMessages = messages.filter((msg) => {
    if (filter === 'all') return true;
    return msg.type === filter;
  });

  const formatTimestamp = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : 'pl-PL', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <>
      <AnimatePresence>
        {latestNotification && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live="polite"
            className="fixed right-4 bottom-4 z-40 w-[calc(100%-2rem)] max-w-sm border border-[#121110] bg-white p-4 shadow-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center bg-[#121110] text-white">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-medium text-[#9A5114]">
                    {t.inbox.newMailToastPrefix}
                  </p>
                  <p className="mt-0.5 truncate text-sm font-semibold text-[#121110]">
                    {latestNotification.subject}
                  </p>
                  <p className="truncate text-xs text-[#5C5349]">
                    {latestNotification.fromName}
                    {latestNotification.totalFormatted
                      ? ` · ${latestNotification.totalFormatted}`
                      : ''}
                  </p>
                  <button
                    type="button"
                    onClick={openInbox}
                    className="mt-2 cursor-pointer text-xs font-semibold text-[#121110] underline underline-offset-4 hover:text-[#9A5114]"
                  >
                    {t.inbox.openInboxToastBtn}
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={dismissNotification}
                aria-label={t.inbox.dismissToastAria}
                className="cursor-pointer p-1 text-[#5C5349] hover:text-[#121110]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-40 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={closeInbox}
              className="fixed inset-0 bg-[#121110]/60 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              aria-label={t.inbox.title}
              className="relative z-50 flex h-full w-full max-w-xl flex-col border-l border-[#DDD4C7] bg-[#F6F3EE] text-[#121110] shadow-2xl"
            >
              <div className="border-b border-[#DDD4C7] bg-white px-6 py-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Inbox className="h-5 w-5 shrink-0 text-[#9A5114]" aria-hidden="true" />
                    <h2 className="truncate font-serif text-xl font-semibold text-[#121110] sm:text-2xl">
                      {t.inbox.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={closeInbox}
                    aria-label={t.inbox.closeAria}
                    className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-[#DDD4C7] text-[#121110] transition-colors hover:bg-[#F6F3EE]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5349]">
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        authStatus?.zohoConfigured ? 'bg-[#2F5D3A]' : 'bg-[#9A5114]'
                      }`}
                    />
                    {authStatus?.zohoConfigured ? t.inbox.zohoConnected : t.inbox.zohoStandby}
                  </span>

                  {isUnlocked && (
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          streamConnected ? 'bg-[#2F5D3A]' : 'bg-[#8A8075]'
                        }`}
                      />
                      {streamConnected ? t.inbox.liveConnected : t.inbox.liveConnecting}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6">
                {!isUnlocked ? (
                  <form
                    onSubmit={handleAuthSubmit}
                    className="space-y-4 border border-[#DDD4C7] bg-white p-6"
                  >
                    <div className="flex items-center gap-2.5">
                      <Lock className="h-5 w-5 text-[#9A5114]" aria-hidden="true" />
                      <h3 className="font-serif text-xl font-semibold text-[#121110]">
                        {needsSetup ? t.inbox.setupTitle : t.inbox.unlockTitle}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-[#4A433C]">
                      {needsSetup ? t.inbox.setupBody : t.inbox.unlockBody}
                    </p>
                    {authStatus?.configuredViaEnv && (
                      <p className="border-l-2 border-[#9A5114] bg-[#FAF8F5] px-3 py-2 font-mono text-[11px] text-[#5C5349]">
                        {t.inbox.envPasscodeNote}
                      </p>
                    )}

                    <div>
                      <input
                        type="password"
                        required
                        minLength={needsSetup ? 6 : 1}
                        value={passcode}
                        onChange={(e) => setPasscode(e.target.value)}
                        placeholder={t.inbox.passcodePlaceholder}
                        className="w-full border border-[#D4C9BA] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#121110] focus:border-[#121110] focus:outline-none"
                      />
                    </div>

                    {authError && (
                      <p
                        role="alert"
                        className="border border-[#9A3412] bg-[#FFF7ED] p-3 text-xs text-[#9A3412]"
                      >
                        {authError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submittingAuth}
                      className="w-full cursor-pointer bg-[#121110] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#2C2723] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submittingAuth
                        ? t.inbox.unlockingBtn
                        : needsSetup
                          ? t.inbox.setupBtn
                          : t.inbox.unlockBtn}
                    </button>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border border-[#DDD4C7] bg-white p-3">
                      <div className="flex items-center gap-1.5">
                        {(['all', 'contact', 'order'] as InboxFilter[]).map((key) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setFilter(key)}
                            className={`cursor-pointer px-3 py-1.5 text-xs font-medium transition-colors ${
                              filter === key
                                ? 'bg-[#121110] text-white'
                                : 'border border-[#DDD4C7] text-[#4A433C] hover:bg-[#F6F3EE]'
                            }`}
                          >
                            {key === 'all'
                              ? t.inbox.filterAll
                              : key === 'contact'
                                ? t.inbox.filterContact
                                : t.inbox.filterOrder}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        {unreadCount > 0 && (
                          <button
                            type="button"
                            onClick={() => void markAllAsRead()}
                            className="inline-flex cursor-pointer items-center gap-1 border border-[#DDD4C7] px-2.5 py-1.5 text-xs font-medium text-[#121110] hover:bg-[#F6F3EE]"
                          >
                            <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.inbox.markAllRead}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => void refreshMessages()}
                          aria-label={t.inbox.refreshBtn}
                          className="inline-flex cursor-pointer items-center gap-1 border border-[#DDD4C7] px-2.5 py-1.5 text-xs font-medium text-[#121110] hover:bg-[#F6F3EE]"
                        >
                          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={lockInbox}
                          className="inline-flex cursor-pointer items-center gap-1 border border-[#DDD4C7] px-2.5 py-1.5 text-xs font-medium text-[#5C5349] hover:bg-[#F6F3EE] hover:text-[#121110]"
                        >
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.inbox.lockBtn}</span>
                        </button>
                      </div>
                    </div>

                    {filteredMessages.length === 0 ? (
                      <div className="border border-[#DDD4C7] bg-white p-8 text-center">
                        <p className="font-serif text-xl font-medium text-[#121110]">
                          {t.inbox.emptyTitle}
                        </p>
                        <p className="mt-2 text-sm text-[#5C5349]">{t.inbox.emptyBody}</p>
                      </div>
                    ) : (
                      <ul className="space-y-3">
                        {filteredMessages.map((msg) => (
                          <li
                            key={msg.id}
                            onClick={() => {
                              if (!msg.read) void markAsRead(msg.id);
                            }}
                            className={`cursor-pointer border bg-white p-4 transition-colors ${
                              msg.read
                                ? 'border-[#DDD4C7]'
                                : 'border-[#9A5114] shadow-sm'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEAE2] pb-2.5">
                              <div className="flex items-center gap-2">
                                {msg.type === 'order' ? (
                                  <ShoppingBag
                                    className="h-4 w-4 text-[#9A5114]"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <Mail className="h-4 w-4 text-[#121110]" aria-hidden="true" />
                                )}
                                <span className="font-mono text-xs font-semibold text-[#121110]">
                                  {msg.type === 'order' ? t.inbox.typeOrder : t.inbox.typeContact}
                                </span>
                                {!msg.read && (
                                  <span className="h-2 w-2 bg-[#9A5114]" aria-hidden="true" />
                                )}
                              </div>

                              <span className="font-mono text-[11px] text-[#6A6056]">
                                {formatTimestamp(msg.createdAt)}
                              </span>
                            </div>

                            <h3 className="mt-2.5 font-serif text-lg font-semibold text-[#121110]">
                              {msg.subject}
                            </h3>

                            <div className="mt-2 grid gap-1 text-xs text-[#4A433C]">
                              <p>
                                <span className="font-semibold text-[#121110]">
                                  {t.inbox.recipientLabel}
                                </span>{' '}
                                <span className="font-mono">{msg.to}</span>
                              </p>
                              <p>
                                <span className="font-semibold text-[#121110]">
                                  {t.inbox.senderLabel}
                                </span>{' '}
                                {msg.fromName}
                                {msg.fromEmail ? ` <${msg.fromEmail}>` : ''}
                              </p>
                              {msg.phone && (
                                <p>
                                  <span className="font-semibold text-[#121110]">
                                    {t.inbox.phoneLabel}
                                  </span>{' '}
                                  <span className="font-mono">{msg.phone}</span>
                                </p>
                              )}
                              {msg.deliveryMethod && (
                                <p>
                                  <span className="font-semibold text-[#121110]">
                                    {t.inbox.deliveryLabel}
                                  </span>{' '}
                                  {msg.deliveryMethod}
                                </p>
                              )}
                              {msg.city && (
                                <p>
                                  <span className="font-semibold text-[#121110]">
                                    {t.inbox.cityLabel}
                                  </span>{' '}
                                  {msg.city}
                                </p>
                              )}
                            </div>

                            {msg.items && msg.items.length > 0 ? (
                              <div className="mt-3 border border-[#ECE6DC] bg-[#FAF8F5] p-3">
                                <ul className="space-y-1 text-xs text-[#121110]">
                                  {msg.items.map((item, idx) => (
                                    <li
                                      key={`${msg.id}-item-${idx}`}
                                      className="flex items-center justify-between gap-2"
                                    >
                                      <span>
                                        {item.quantity} × {item.name} ({item.volumeMl} ml)
                                      </span>
                                      <span className="font-mono tabular-nums">
                                        {item.lineTotalFormatted}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                                {msg.totalFormatted && (
                                  <div className="mt-2 flex items-center justify-between border-t border-[#E2D9CB] pt-2 text-xs font-semibold text-[#121110]">
                                    <span>{t.inbox.totalLabel}</span>
                                    <span className="font-mono tabular-nums">
                                      {msg.totalFormatted}
                                    </span>
                                  </div>
                                )}
                              </div>
                            ) : (
                              <p className="mt-3 whitespace-pre-wrap border border-[#ECE6DC] bg-[#FAF8F5] p-3 text-xs leading-relaxed text-[#3B342D]">
                                {msg.bodyText}
                              </p>
                            )}

                            <div className="mt-3 flex items-center justify-between gap-2 text-[11px] font-mono">
                              <span
                                className={`inline-flex items-center gap-1.5 ${
                                  msg.zohoStatus === 'sent'
                                    ? 'text-[#2F5D3A]'
                                    : msg.zohoStatus === 'failed'
                                      ? 'text-[#9A3412]'
                                      : 'text-[#6A6056]'
                                }`}
                              >
                                {msg.zohoStatus === 'sent' ? (
                                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                ) : msg.zohoStatus === 'failed' ? (
                                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                ) : (
                                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                )}
                                {msg.zohoStatus === 'sent'
                                  ? t.inbox.statusSent
                                  : msg.zohoStatus === 'failed'
                                    ? t.inbox.statusFailed
                                    : t.inbox.statusQueued}
                              </span>
                              {msg.orderNumber && (
                                <span className="text-[#4A433C]">{msg.orderNumber}</span>
                              )}
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
