import { Play } from 'lucide-react';
import { DEVELOPER_INFO, KAPTORA_ASSETS } from '../data/kaptoraData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { useLanguage } from '../i18n/LanguageContext';

interface FooterProps {
  onOpenDownload: () => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenSupport: () => void;
}

export function Footer({
  onOpenDownload,
  onOpenPrivacy,
  onOpenTerms,
  onOpenSupport,
}: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="bg-white border-t border-[#172554]/8">
      {/* Closing conversion band using the brand splash poster artwork */}
      <div className="mx-auto max-w-6xl px-5 pt-20 pb-16 sm:px-8">
        <Reveal>
          <div className="studio-dark-band relative overflow-hidden rounded-[36px] text-white shadow-[0_30px_80px_-28px_rgba(13,22,51,0.5)]">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -left-16 h-[320px] w-[540px] opacity-25"
              viewBox="0 0 540 320"
              fill="none"
            >
              <path
                d="M-30 220C120 80 280 290 460 120C505 78 540 90 580 40"
                stroke="url(#ctaWaveGrad)"
                strokeWidth="1.4"
              />
              <defs>
                <linearGradient id="ctaWaveGrad" x1="0" y1="0" x2="540" y2="200" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#08C8F0" />
                  <stop offset="0.55" stopColor="#2563EB" />
                  <stop offset="1" stopColor="#7029E8" />
                </linearGradient>
              </defs>
            </svg>

            <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="p-8 sm:p-12 md:col-span-7 space-y-5">
                <p className="text-sm font-semibold text-[#38BDF8]">{t.footer.kicker}</p>
                <h2 className="text-[clamp(1.95rem,3.6vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white text-balance">
                  {t.footer.title}
                </h2>
                <p className="max-w-lg text-base leading-relaxed text-white/76">
                  {t.footer.subtitle}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={onOpenDownload}
                    className="cta-sheen inline-flex items-center justify-center gap-2.5 rounded-2xl kaptora-gradient kaptora-gradient-hover px-7 py-4 text-base font-bold text-white shadow-xl shadow-[#08C8F0]/25 whitespace-nowrap"
                  >
                    <Play className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
                    <span>{t.footer.cta}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenSupport}
                    className="studio-glass-dark rounded-2xl px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                  >
                    {t.footer.ask}
                  </button>
                </div>
              </div>

              <div className="md:col-span-5 flex items-center justify-center p-6 sm:p-8 md:h-full">
                <div className="rounded-3xl bg-white p-2 shadow-2xl shadow-black/30 animate-float-slow">
                  <ResilientImage
                    src={KAPTORA_ASSETS.splashPoster}
                    alt="Kaptora — Capture. Create. Share."
                    fallbackTitle="Kaptora Studio"
                    className="max-h-[340px] w-auto rounded-[20px] object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Quiet footer bar */}
      <div className="border-t border-[#172554]/8 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <img
              src={KAPTORA_ASSETS.logoMark}
              alt=""
              width={26}
              height={26}
              className="h-6.5 w-6.5 rounded-lg object-contain"
            />
            <span className="text-sm font-bold text-[#172554]">Kaptora</span>
            <span className="text-xs text-[#172554]/45" aria-hidden="true">
              ·
            </span>
            <span className="text-xs text-[#172554]/62">
              {DEVELOPER_INFO.fullName} ({DEVELOPER_INFO.brandHandle})
            </span>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#172554]/70"
            aria-label="Footer navigation"
          >
            <a href="#features" className="hover:text-[#172554] transition-colors">
              {t.nav.features}
            </a>
            <a href="#tour" className="hover:text-[#172554] transition-colors">
              {t.nav.tour}
            </a>
            <a href="#compare" className="hover:text-[#172554] transition-colors">
              {t.nav.compare}
            </a>
            <a href="#developer" className="hover:text-[#172554] transition-colors">
              {t.nav.developer}
            </a>
            <a
              href={DEVELOPER_INFO.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2563EB] transition-colors"
            >
              {t.footer.portfolio}
            </a>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-[#172554] transition-colors"
            >
              {t.footer.privacy}
            </button>
            <button
              type="button"
              onClick={onOpenTerms}
              className="hover:text-[#172554] transition-colors"
            >
              {t.footer.terms}
            </button>
            <button
              type="button"
              onClick={onOpenSupport}
              className="hover:text-[#172554] transition-colors"
            >
              {t.footer.support}
            </button>
          </nav>

          <p className="text-xs text-[#172554]/55">
            © {new Date().getFullYear()} {DEVELOPER_INFO.brandHandle} · {t.developer.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
