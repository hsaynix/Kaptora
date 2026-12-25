import { useEffect, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  X,
} from 'lucide-react';
import { DEVELOPER_INFO, KAPTORA_ASSETS, SUPPORT_EMAIL } from '../data/kaptoraData';
import { useLanguage } from '../i18n/LanguageContext';

export type ActiveModal = 'none' | 'download' | 'support';

interface InfoModalsProps {
  activeModal: ActiveModal;
  onClose: () => void;
  onSwitchModal: (modal: ActiveModal) => void;
}

export function InfoModals({ activeModal, onClose, onSwitchModal }: InfoModalsProps) {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topicIndex, setTopicIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ email?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifyError, setNotifyError] = useState('');

  const selectedTopic = t.modals.topics[topicIndex] ?? t.modals.topics[0];

  const supportSubject = `[Kaptora] ${selectedTopic}`;
  const supportBodyText = [
    name.trim() ? `Name: ${name.trim()}` : null,
    email.trim() ? `Reply-to: ${email.trim()}` : null,
    `Topic: ${selectedTopic}`,
    '',
    message.trim(),
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  const supportMailtoHref = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
    supportSubject,
  )}&body=${encodeURIComponent(supportBodyText)}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(`${supportSubject}\n\n${supportBodyText}`);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      setCopiedMessage(false);
    }
  };

  const handleNotifySubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = notifyEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNotifyError(t.modals.notifyError);
      return;
    }
    setNotifyError('');
    const href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
      '[Kaptora] Google Play Launch Alert',
    )}&body=${encodeURIComponent(
      `Please notify me when Kaptora launches on Google Play.\n\nMy email: ${trimmed}`,
    )}`;
    window.location.href = href;
  };

  useEffect(() => {
    if (activeModal === 'none') return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeModal, onClose]);

  useEffect(() => {
    if (activeModal === 'support') {
      setErrors({});
    }
  }, [activeModal]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSupportSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: { email?: string; message?: string } = {};

    const trimmedEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      nextErrors.email = t.modals.emailError;
    }
    if (message.trim().length < 10) {
      nextErrors.message = t.modals.messageError;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const resetSupportForm = () => {
    setName('');
    setEmail('');
    setTopicIndex(0);
    setMessage('');
    setErrors({});
    setSubmitted(false);
  };

  return (
    <AnimatePresence>
      {activeModal !== 'none' && (
        <motion.div
          key="info-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172554]/65 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-heading"
          onClick={onClose}
        >
          <motion.div
            key={activeModal}
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="relative flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Shared Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#172554]/8 px-6 py-5 sm:px-8">
              <div className="space-y-1">
                {activeModal === 'download' && (
                  <>
                    <p className="text-xs font-semibold text-[#2563EB]">{t.modals.launchKicker}</p>
                    <h3 id="modal-heading" className="text-xl font-bold text-[#172554]">
                      {t.modals.launchTitle}
                    </h3>
                  </>
                )}
                {activeModal === 'support' && (
                  <>
                    <p className="text-xs font-semibold text-[#7029E8]">{t.modals.supportKicker}</p>
                    <h3 id="modal-heading" className="text-xl font-bold text-[#172554]">
                      {t.modals.supportTitle}
                    </h3>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#172554]/10 text-[#172554] hover:bg-[#F7F9FF]"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Modal Content */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8">
              {activeModal === 'download' && (
                <div className="space-y-6">
                  <div className="flex items-center gap-4 rounded-2xl bg-[#F7F9FF] p-4 border border-[#172554]/6">
                    <img
                      src={KAPTORA_ASSETS.logoMark}
                      alt="Kaptora logo"
                      width={56}
                      height={56}
                      className="h-14 w-14 rounded-2xl bg-white p-1.5 shadow-sm object-contain shrink-0"
                    />
                    <div className="space-y-0.5">
                      <p className="text-base font-bold text-[#172554]">
                        Kaptora — Studio Screen Recorder
                      </p>
                      <p className="text-xs text-[#172554]/65">
                        v1.0 · {t.hero.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 text-sm text-[#172554]/80 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[#172554]/8 p-4">
                      <p className="text-xs font-medium text-[#172554]/55">{t.modals.platform}</p>
                      <p className="mt-1 font-semibold text-[#172554]">{t.modals.platformVal}</p>
                    </div>
                    <div className="rounded-2xl border border-[#172554]/8 p-4">
                      <p className="text-xs font-medium text-[#172554]/55">{t.modals.storageModel}</p>
                      <p className="mt-1 font-semibold text-[#172554]">{t.modals.storageVal}</p>
                    </div>
                    <div className="rounded-2xl border border-[#172554]/8 p-4">
                      <p className="text-xs font-medium text-[#172554]/55">{t.modals.captureEngine}</p>
                      <p
                        dir="ltr"
                        className="mt-1 font-mono font-semibold text-[#172554] tabular-nums text-start"
                      >
                        720p / 1080p / Native · 60fps
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#172554]/8 p-4">
                      <p className="text-xs font-medium text-[#172554]/55">{t.modals.includedTools}</p>
                      <p className="mt-1 font-semibold text-[#172554]">{t.modals.includedVal}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl bg-[#EEF4FF] p-4 border border-[#2563EB]/15">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#2563EB] shadow-sm">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="text-sm text-[#172554]">
                      <strong>{t.modals.launchingNote}</strong>{' '}
                      <strong>{DEVELOPER_INFO.brandHandle}</strong> ({DEVELOPER_INFO.fullName}).{' '}
                      {t.modals.launchingSub}
                    </p>
                  </div>

                  <form onSubmit={handleNotifySubmit} className="space-y-2.5 pt-1" noValidate>
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        dir="ltr"
                        type="email"
                        value={notifyEmail}
                        onChange={(e) => {
                          setNotifyEmail(e.target.value);
                          if (notifyError) setNotifyError('');
                        }}
                        placeholder={t.modals.notifyPlaceholder}
                        className={`flex-1 rounded-xl border bg-white px-3.5 py-3 text-sm text-[#172554] placeholder:text-[#172554]/42 focus:outline-none focus:ring-2 ${
                          notifyError
                            ? 'border-[#F43F5E] focus:ring-[#F43F5E]/20'
                            : 'border-[#172554]/15 focus:border-[#2563EB] focus:ring-[#2563EB]/20'
                        }`}
                      />
                      <button
                        type="submit"
                        className="cta-sheen inline-flex items-center justify-center gap-2 rounded-xl kaptora-gradient px-5 py-3 text-sm font-bold text-white whitespace-nowrap shrink-0"
                      >
                        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{t.modals.notifyBtn}</span>
                      </button>
                    </div>
                    {notifyError && (
                      <p className="text-xs font-medium text-[#F43F5E]">{notifyError}</p>
                    )}
                  </form>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => onSwitchModal('support')}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F7F9FF] px-4 py-3 text-xs font-semibold text-[#172554] border border-[#172554]/10 hover:border-[#2563EB]/40 hover:text-[#2563EB]"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                      <span>{t.modals.contactLaunch}</span>
                    </button>
                    <a
                      href={DEVELOPER_INFO.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#172554]/12 bg-white px-4 py-3 text-xs font-semibold text-[#172554] transition-colors hover:border-[#2563EB]/40 hover:text-[#2563EB]"
                    >
                      <Globe className="h-3.5 w-3.5 text-[#7029E8]" aria-hidden="true" />
                      <span>{t.modals.visitPortfolio}</span>
                      <ExternalLink className="h-3 w-3 opacity-75" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}

              {activeModal === 'support' && (
                <div className="space-y-5">
                  {submitted ? (
                    <div className="space-y-5 py-4 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2563EB]/10 text-[#2563EB]">
                        <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-lg font-bold text-[#172554]">
                          {t.modals.receivedTitle}
                        </h4>
                        <p className="mx-auto max-w-sm text-sm leading-relaxed text-[#172554]/70">
                          {name.trim() ? `${name.trim()} — ` : ''}
                          {t.modals.receivedBody}{' '}
                          <span dir="ltr" className="font-semibold text-[#172554]">
                            {SUPPORT_EMAIL}
                          </span>
                          {' '}({selectedTopic}).
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                        <a
                          href={supportMailtoHref}
                          className="cta-sheen inline-flex items-center gap-2 rounded-xl kaptora-gradient px-5 py-2.5 text-sm font-bold text-white"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>{t.modals.openEmailApp}</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#172554] border border-[#172554]/12 hover:border-[#2563EB]/40"
                        >
                          {copiedMessage ? (
                            <>
                              <Check className="h-4 w-4 text-[#0891B2]" aria-hidden="true" />
                              <span>{t.modals.messageCopied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" aria-hidden="true" />
                              <span>{t.modals.copyMessage}</span>
                            </>
                          )}
                        </button>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={resetSupportForm}
                          className="text-xs font-semibold text-[#2563EB] hover:text-[#7029E8]"
                        >
                          {t.modals.sendAnother}
                        </button>
                        <span className="text-[#172554]/25" aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={onClose}
                          className="text-xs font-semibold text-[#172554]/65 hover:text-[#172554]"
                        >
                          {t.modals.done}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F7F9FF] px-4 py-3 border border-[#172554]/6">
                        <span className="inline-flex items-center gap-2 text-sm text-[#172554]/80">
                          <Mail className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                          <span dir="ltr" className="font-mono text-xs sm:text-sm">
                            {SUPPORT_EMAIL}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#172554] border border-[#172554]/10 hover:border-[#2563EB]/40"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#0891B2]" aria-hidden="true" />
                              {t.developer.copied}
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              {t.developer.copy}
                            </>
                          )}
                        </button>
                      </div>

                      <form onSubmit={handleSupportSubmit} className="space-y-4" noValidate>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div className="space-y-1.5">
                            <label
                              htmlFor="support-name"
                              className="block text-xs font-semibold text-[#172554]/75"
                            >
                              {t.modals.nameLabel}
                            </label>
                            <input
                              id="support-name"
                              type="text"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder={t.modals.namePlaceholder}
                              className="w-full rounded-xl border border-[#172554]/15 bg-white px-3.5 py-2.5 text-sm text-[#172554] placeholder:text-[#172554]/40 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label
                              htmlFor="support-email"
                              className="block text-xs font-semibold text-[#172554]/75"
                            >
                              {t.modals.emailLabel}
                            </label>
                            <input
                              id="support-email"
                              dir="ltr"
                              type="email"
                              required
                              value={email}
                              onChange={(e) => {
                                setEmail(e.target.value);
                                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                              }}
                              placeholder="you@example.com"
                              className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#172554] placeholder:text-[#172554]/40 focus:outline-none focus:ring-2 ${
                                errors.email
                                  ? 'border-[#F43F5E] focus:ring-[#F43F5E]/20'
                                  : 'border-[#172554]/15 focus:border-[#2563EB] focus:ring-[#2563EB]/20'
                              }`}
                            />
                            {errors.email && (
                              <p className="text-xs font-medium text-[#F43F5E]">{errors.email}</p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="support-topic"
                            className="block text-xs font-semibold text-[#172554]/75"
                          >
                            {t.modals.topicLabel}
                          </label>
                          <select
                            id="support-topic"
                            value={topicIndex}
                            onChange={(e) => setTopicIndex(Number(e.target.value))}
                            className="w-full rounded-xl border border-[#172554]/15 bg-white px-3.5 py-2.5 text-sm text-[#172554] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                          >
                            {t.modals.topics.map((item, idx) => (
                              <option key={item} value={idx}>
                                {item}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="support-message"
                            className="block text-xs font-semibold text-[#172554]/75"
                          >
                            {t.modals.messageLabel}
                          </label>
                          <textarea
                            id="support-message"
                            rows={4}
                            required
                            value={message}
                            onChange={(e) => {
                              setMessage(e.target.value);
                              if (errors.message) {
                                setErrors((prev) => ({ ...prev, message: undefined }));
                              }
                            }}
                            placeholder={t.modals.messagePlaceholder}
                            className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#172554] placeholder:text-[#172554]/40 focus:outline-none focus:ring-2 ${
                              errors.message
                                ? 'border-[#F43F5E] focus:ring-[#F43F5E]/20'
                                : 'border-[#172554]/15 focus:border-[#2563EB] focus:ring-[#2563EB]/20'
                            }`}
                          />
                          {errors.message && (
                            <p className="text-xs font-medium text-[#F43F5E]">{errors.message}</p>
                          )}
                        </div>

                        <button
                          type="submit"
                          className="inline-flex w-full items-center justify-center rounded-2xl kaptora-gradient kaptora-gradient-hover px-6 py-3.5 text-sm font-bold text-white"
                        >
                          {t.modals.sendBtn}
                        </button>
                      </form>
                    </>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
