'use client';

import { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';
import { useInbox } from '@/components/InboxContext';
import { useLanguage } from '@/components/LanguageContext';
import type { ZohoDeliveryStatus } from '@/lib/mail-store';

export function ContactForm() {
  const { t } = useLanguage();
  const { openInbox } = useInbox();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subjectIndex, setSubjectIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [zohoStatus, setZohoStatus] = useState<ZohoDeliveryStatus | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setSubmitError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/mail/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          name: name.trim(),
          email: email.trim(),
          subject: t.contact.subjects[subjectIndex] || t.contact.subjects[0],
          message: message.trim(),
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        zohoStatus?: ZohoDeliveryStatus;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setSubmitError(data.error || t.contact.errorGeneric);
        return;
      }

      setZohoStatus(data.zohoStatus ?? 'queued_no_credentials');
      setSubmitted(true);
    } catch {
      setSubmitError(t.contact.errorGeneric);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="border border-[#DDD4C7] bg-white p-8">
        <div className="flex items-center gap-3 text-[#2F5D3A]">
          <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
          <h3 className="font-serif text-2xl font-semibold text-[#121110]">
            {t.contact.sentTitle}
          </h3>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#4A433C]">
          {t.contact.sentBody(name, email)}
        </p>
        <p className="mt-3 border-l-2 border-[#9A5114] bg-[#FAF8F5] px-3 py-2 text-xs leading-relaxed text-[#4A433C]">
          {zohoStatus === 'sent' ? t.contact.zohoSentNote : t.contact.zohoQueuedNote}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={openInbox}
            className="inline-flex cursor-pointer items-center gap-2 bg-[#121110] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2C2723]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.contact.openInboxBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setZohoStatus(null);
              setMessage('');
            }}
            className="cursor-pointer border border-[#121110] px-4 py-2 text-xs font-medium text-[#121110] hover:bg-[#F6F3EE]"
          >
            {t.contact.sendAnotherBtn}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 border border-[#DDD4C7] bg-white p-6 sm:p-8">
      <h2 className="font-serif text-2xl font-semibold text-[#121110]">{t.contact.formTitle}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-xs font-medium text-[#4A433C]">
            {t.contact.nameLabel}
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-[#D4C9BA] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#121110] focus:border-[#121110] focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-xs font-medium text-[#4A433C]">
            {t.contact.emailLabel}
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-[#D4C9BA] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#121110] focus:border-[#121110] focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-subject" className="block text-xs font-medium text-[#4A433C]">
          {t.contact.subjectLabel}
        </label>
        <select
          id="contact-subject"
          value={subjectIndex}
          onChange={(e) => setSubjectIndex(Number(e.target.value))}
          className="w-full border border-[#D4C9BA] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#121110] focus:border-[#121110] focus:outline-none"
        >
          {t.contact.subjects.map((subj, idx) => (
            <option key={subj} value={idx}>
              {subj}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-xs font-medium text-[#4A433C]">
          {t.contact.messageLabel}
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full border border-[#D4C9BA] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#121110] focus:border-[#121110] focus:outline-none"
        />
      </div>

      {submitError && (
        <p role="alert" className="border border-[#9A3412] bg-[#FFF7ED] p-3 text-xs text-[#9A3412]">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="cursor-pointer bg-[#121110] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#2C2723] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? t.contact.sendingBtn : t.contact.submitBtn}
      </button>
    </form>
  );
}
