import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Play,
} from 'lucide-react';
import { DEVELOPER_INFO, KAPTORA_ASSETS } from '../data/kaptoraData';
import { Reveal } from './Reveal';
import { useLanguage } from '../i18n/LanguageContext';

interface DeveloperSectionProps {
  onOpenDownload: () => void;
  onOpenSupport: () => void;
}

export function DeveloperSection({ onOpenDownload, onOpenSupport }: DeveloperSectionProps) {
  const { t } = useLanguage();
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <section
      id="developer"
      className="studio-soft-mesh py-20 lg:py-28 border-t border-[#172554]/6"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-[32px] bg-white border border-[#172554]/8 shadow-[0_28px_70px_-32px_rgba(23,37,84,0.22)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Deep Navy Developer Identity Panel */}
              <div className="studio-dark-band lg:col-span-5 p-8 sm:p-10 lg:p-11 text-white flex flex-col justify-between gap-7">
                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-lg">
                      <img
                        src={KAPTORA_ASSETS.logoMark}
                        alt="Kaptora by Hsaynix"
                        width={48}
                        height={48}
                        className="h-12 w-12 object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#38BDF8]">{t.developer.builtBy}</p>
                      <h2 className="text-2xl font-extrabold tracking-tight text-white">
                        {DEVELOPER_INFO.fullName}
                      </h2>
                      <p className="text-sm text-white/72">
                        {DEVELOPER_INFO.brandHandle} · {t.developer.location}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-white/78 sm:text-base">
                    {t.developer.bodyPrefix}{' '}
                    <strong className="font-semibold text-white">
                      {DEVELOPER_INFO.fullName}
                    </strong>{' '}
                    {t.developer.bodyMiddle}{' '}
                    <strong className="font-semibold text-white">
                      {DEVELOPER_INFO.brandHandle}
                    </strong>
                    {t.developer.bodySuffix}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <motion.a
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    href={DEVELOPER_INFO.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-sheen inline-flex items-center justify-center gap-2 rounded-xl kaptora-gradient px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#08C8F0]/25 whitespace-nowrap"
                  >
                    <Globe className="h-4 w-4" aria-hidden="true" />
                    <span>{t.developer.visitPortfolio}</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-85" aria-hidden="true" />
                  </motion.a>

                  <motion.button
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={onOpenSupport}
                    className="studio-glass-dark inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/15 whitespace-nowrap"
                  >
                    <MessageSquare className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                    <span>{t.developer.sendMessage}</span>
                  </motion.button>
                </div>
              </div>

              {/* Direct contact grid */}
              <div className="lg:col-span-7 grid grid-cols-1 gap-4 p-7 sm:grid-cols-2 sm:p-9 lg:p-10 content-center bg-white">
                <button
                  type="button"
                  onClick={onOpenDownload}
                  className="group flex flex-col justify-between rounded-2xl bg-[#F7F9FF] p-5 text-start border border-[#172554]/6 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#2563EB]/30 hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="icon-well-blue flex h-9 w-9 items-center justify-center rounded-xl shrink-0">
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-[#172554]/60">
                      {t.developer.playLabel}
                    </span>
                  </div>
                  <p className="mt-3 text-base font-bold text-[#172554] group-hover:text-[#2563EB] transition-colors">
                    {DEVELOPER_INFO.brandHandle}
                  </p>
                  <p className="mt-0.5 text-xs text-[#172554]/58">{t.developer.playSub}</p>
                </button>

                <div className="flex flex-col justify-between rounded-2xl bg-[#F7F9FF] p-5 border border-[#172554]/6">
                  <div className="flex items-center gap-3">
                    <div className="icon-well-purple flex h-9 w-9 items-center justify-center rounded-xl shrink-0">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-[#172554]/60">
                      {t.developer.locationLabel}
                    </span>
                  </div>
                  <p className="mt-3 text-base font-bold text-[#172554]">
                    {t.developer.location}
                  </p>
                  <p className="mt-0.5 text-xs text-[#172554]/58">{t.developer.role}</p>
                </div>

                <div className="flex flex-col justify-between rounded-2xl bg-[#F7F9FF] p-5 border border-[#172554]/6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="icon-well-cyan flex h-9 w-9 items-center justify-center rounded-xl shrink-0">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-medium text-[#172554]/60">
                        {t.developer.emailLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(DEVELOPER_INFO.email, 'email')}
                      className="inline-flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-[11px] font-semibold text-[#172554]/75 border border-[#172554]/10 hover:border-[#2563EB]/40"
                      aria-label="Copy developer email"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="h-3 w-3 text-[#0284C7]" aria-hidden="true" />
                          {t.developer.copied}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          {t.developer.copy}
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    dir="ltr"
                    href={`mailto:${DEVELOPER_INFO.email}`}
                    className="mt-3 break-all text-start font-mono text-sm font-semibold text-[#172554] hover:text-[#2563EB] transition-colors"
                  >
                    {DEVELOPER_INFO.email}
                  </a>
                </div>

                <div className="flex flex-col justify-between rounded-2xl bg-[#F7F9FF] p-5 border border-[#172554]/6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="icon-well-blue flex h-9 w-9 items-center justify-center rounded-xl shrink-0">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-medium text-[#172554]/60">
                        {t.developer.phoneLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(DEVELOPER_INFO.phoneDisplay, 'phone')}
                      className="inline-flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-[11px] font-semibold text-[#172554]/75 border border-[#172554]/10 hover:border-[#2563EB]/40"
                      aria-label="Copy developer phone number"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="h-3 w-3 text-[#0284C7]" aria-hidden="true" />
                          {t.developer.copied}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          {t.developer.copy}
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    dir="ltr"
                    href={DEVELOPER_INFO.phoneHref}
                    className="mt-3 text-start font-mono text-sm font-semibold text-[#172554] tabular-nums hover:text-[#2563EB] transition-colors"
                  >
                    {DEVELOPER_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
