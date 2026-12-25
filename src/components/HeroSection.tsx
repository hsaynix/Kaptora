import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Gauge,
  MonitorPlay,
  PenTool,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { DEVELOPER_INFO, KAPTORA_ASSETS } from '../data/kaptoraData';
import { ResilientImage } from './ResilientImage';
import { useLanguage } from '../i18n/LanguageContext';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onOpenDownload: () => void;
  onInspectScreen: (screenshotId: string) => void;
}

const SPEC_ICONS = [MonitorPlay, Gauge, PenTool, ShieldCheck] as const;
const SPEC_WELLS = ['icon-well-blue', 'icon-well-purple', 'icon-well-cyan', 'icon-well-blue'] as const;

export function HeroSection({ onOpenDownload, onInspectScreen }: HeroSectionProps) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const centerPhoneRef = useRef<HTMLButtonElement | null>(null);
  const leftPhoneRef = useRef<HTMLButtonElement | null>(null);
  const rightPhoneRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Initial hero entrance choreography
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('[data-hero-stagger]', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        clearProps: 'transform,opacity',
      });

      if (centerPhoneRef.current) {
        tl.from(
          centerPhoneRef.current,
          {
            y: 42,
            scale: 0.94,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.55',
        );
      }

      if (leftPhoneRef.current) {
        tl.from(
          leftPhoneRef.current,
          {
            x: -34,
            y: 26,
            opacity: 0,
            duration: 0.85,
            clearProps: 'opacity',
          },
          '-=0.68',
        );
      }

      if (rightPhoneRef.current) {
        tl.from(
          rightPhoneRef.current,
          {
            x: 34,
            y: -22,
            opacity: 0,
            duration: 0.85,
            clearProps: 'opacity',
          },
          '-=0.72',
        );
      }

      // ScrollTrigger depth parallax across the three real app screens
      if (centerPhoneRef.current) {
        gsap.to(centerPhoneRef.current, {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      if (leftPhoneRef.current) {
        gsap.to(leftPhoneRef.current, {
          y: -64,
          rotation: -4,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.9,
          },
        });
      }

      if (rightPhoneRef.current) {
        gsap.to(rightPhoneRef.current, {
          y: 44,
          rotation: 4.5,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.9,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative hero-wave-surface overflow-hidden"
    >
      {/* Animated ambient gradient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#08C8F0]/18 blur-3xl animate-ambient-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 top-4 h-96 w-96 rounded-full bg-[#7029E8]/14 blur-3xl animate-ambient-drift-reverse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#2563EB]/10 blur-3xl animate-ambient-drift"
      />

      {/* Animated flowing wave linework echoing Kaptora's native brand aesthetic */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-24 h-[560px] w-[780px] opacity-45"
        viewBox="0 0 780 560"
        fill="none"
      >
        <path
          className="animate-wave-draw"
          d="M-40 180C120 50 300 310 490 165C630 58 700 130 810 38"
          stroke="url(#heroWaveGrad)"
          strokeWidth="1.35"
        />
        <path
          className="animate-wave-draw"
          style={{ animationDelay: '180ms' }}
          d="M-40 218C138 88 320 340 508 198C645 96 718 164 810 78"
          stroke="url(#heroWaveGrad)"
          strokeWidth="1.15"
          opacity="0.72"
        />
        <path
          className="animate-wave-draw"
          style={{ animationDelay: '340ms' }}
          d="M-40 258C152 126 338 370 526 232C660 132 730 198 810 116"
          stroke="url(#heroWaveGrad)"
          strokeWidth="1"
          opacity="0.45"
        />
        <defs>
          <linearGradient id="heroWaveGrad" x1="0" y1="0" x2="780" y2="340" gradientUnits="userSpaceOnUse">
            <stop stopColor="#08C8F0" />
            <stop offset="0.52" stopColor="#2563EB" />
            <stop offset="1" stopColor="#7029E8" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 lg:pb-24 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left column: Proposition, CTA, and creator attribution */}
          <div className="lg:col-span-6">
            <div data-hero-stagger className="flex items-center gap-3">
              <img
                src={KAPTORA_ASSETS.logoMark}
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 rounded-xl bg-white p-1 shadow-sm ring-1 ring-[#172554]/8 object-contain"
              />
              <p className="text-sm font-semibold tracking-wide text-[#2563EB]">
                {t.hero.kicker}
              </p>
            </div>

            <h1
              data-hero-stagger
              className="mt-5 max-w-2xl text-[clamp(2.45rem,4.8vw,4.1rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#172554] text-balance"
            >
              {t.hero.titleStart}{' '}
              <span className="kaptora-text-gradient" dir="ltr">
                {t.hero.titleHighlight}
              </span>
            </h1>

            <p
              data-hero-stagger
              className="mt-6 max-w-xl text-base leading-relaxed text-[#172554]/74 sm:text-lg"
            >
              {t.hero.subtitle}
            </p>

            <div
              data-hero-stagger
              className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                onClick={onOpenDownload}
                className="cta-sheen inline-flex items-center justify-center gap-2.5 rounded-2xl kaptora-gradient px-7 py-4 text-base font-bold text-white shadow-xl shadow-[#2563EB]/25 whitespace-nowrap shrink-0"
              >
                <Play className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
              </motion.button>

              <motion.a
                href="#tour"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#172554]/12 bg-white/90 px-5 py-4 text-sm font-semibold text-[#172554] backdrop-blur-sm transition-colors hover:border-[#2563EB]/40 hover:bg-white hover:text-[#2563EB] whitespace-nowrap shrink-0"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </motion.a>
            </div>

            <div
              data-hero-stagger
              className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#172554]/62"
            >
              <span>{t.hero.tagline}</span>
              <span aria-hidden="true">·</span>
              <span>
                {t.hero.by}{' '}
                <a
                  href="#developer"
                  className="font-semibold text-[#172554]/85 underline decoration-[#172554]/25 underline-offset-4 transition-colors hover:text-[#2563EB]"
                >
                  {DEVELOPER_INFO.fullName}
                </a>{' '}
                ({DEVELOPER_INFO.brandHandle})
              </span>
              <span aria-hidden="true">·</span>
              <span>{t.hero.noAccount}</span>
            </div>
          </div>

          {/* Right column: Layered real app screens with viewfinder brackets & orbital depth */}
          <div className="lg:col-span-6 relative flex items-center justify-center py-6 lg:py-10">
            {/* Soft rotating studio orbital ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[380px] w-[380px] sm:h-[460px] sm:w-[460px] rounded-full border border-dashed border-[#2563EB]/20 animate-orbit-slow"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[300px] w-[300px] sm:h-[360px] sm:w-[360px] rounded-full bg-gradient-to-tr from-[#08C8F0]/16 via-[#2563EB]/12 to-[#7029E8]/18 blur-2xl"
            />

            {/* Screen-capture viewfinder corner brackets */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 inset-y-2 sm:inset-x-6 sm:inset-y-4"
            >
              <span className="absolute left-0 top-0 h-7 w-7 rounded-tl-xl border-l-2 border-t-2 border-[#2563EB]/35" />
              <span className="absolute right-0 top-0 h-7 w-7 rounded-tr-xl border-r-2 border-t-2 border-[#7029E8]/35" />
              <span className="absolute bottom-0 left-0 h-7 w-7 rounded-bl-xl border-b-2 border-l-2 border-[#08C8F0]/45" />
              <span className="absolute bottom-0 right-0 h-7 w-7 rounded-br-xl border-b-2 border-r-2 border-[#2563EB]/35" />
            </div>

            <div className="relative flex w-full max-w-[500px] items-center justify-center">
              <button
                ref={leftPhoneRef}
                type="button"
                onClick={() => onInspectScreen('floating-tools')}
                className="hidden sm:block absolute left-0 bottom-6 z-10 w-[165px] lg:w-[185px] -rotate-2 overflow-hidden rounded-[22px] bg-white p-1.5 shadow-[0_24px_54px_-20px_rgba(112,41,232,0.28)] ring-1 ring-[#172554]/8 transition-shadow duration-200 hover:z-30 hover:shadow-[0_30px_64px_-18px_rgba(112,41,232,0.36)]"
                aria-label="Inspect floating controls and live annotation screen"
              >
                <ResilientImage
                  src={KAPTORA_ASSETS.onboardingFloating}
                  alt="Kaptora floating controls and live annotation screen"
                  fallbackTitle="Floating Controls"
                  loading="eager"
                  className="aspect-[9/16] w-full rounded-[17px] object-cover"
                />
              </button>

              <button
                ref={rightPhoneRef}
                type="button"
                onClick={() => onInspectScreen('library-clips')}
                className="hidden sm:block absolute right-0 top-6 z-10 w-[160px] lg:w-[180px] rotate-2 overflow-hidden rounded-[22px] bg-white p-1.5 shadow-[0_24px_54px_-20px_rgba(8,200,240,0.26)] ring-1 ring-[#172554]/8 transition-shadow duration-200 hover:z-30 hover:shadow-[0_30px_64px_-18px_rgba(8,200,240,0.34)]"
                aria-label="Inspect Kaptora clip library screen"
              >
                <ResilientImage
                  src={KAPTORA_ASSETS.libraryScreen}
                  alt="Kaptora library screen showing organized recorded clips"
                  fallbackTitle="Clip Library"
                  loading="eager"
                  className="aspect-[9/16] w-full rounded-[17px] object-cover"
                />
              </button>

              <button
                ref={centerPhoneRef}
                type="button"
                onClick={() => onInspectScreen('record-main')}
                className="relative z-20 w-full max-w-[290px] sm:max-w-[285px] lg:max-w-[300px] overflow-hidden rounded-[30px] bg-white p-2 shadow-[0_32px_80px_-24px_rgba(23,37,84,0.34)] ring-1 ring-[#172554]/10 transition-shadow duration-200 hover:shadow-[0_38px_90px_-22px_rgba(37,99,235,0.34)]"
                aria-label="Inspect the Kaptora main recording screen"
              >
                <div className="overflow-hidden rounded-[23px] bg-[#F7F9FF]">
                  <ResilientImage
                    src={KAPTORA_ASSETS.recordScreen}
                    alt="Kaptora main recording screen displaying 1080p 60fps capture controls and timer"
                    fallbackTitle="Kaptora Studio Recorder"
                    loading="eager"
                    className="aspect-[9/16] w-full object-cover"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Full-width technical specification strip with crisp Lucide icon wells */}
        <div className="mt-14 grid grid-cols-1 gap-4 border-t border-[#172554]/10 pt-8 sm:grid-cols-2 md:grid-cols-4 lg:mt-16">
          {t.hero.specs.map((spec, idx) => {
            const Icon = SPEC_ICONS[idx % SPEC_ICONS.length];
            const well = SPEC_WELLS[idx % SPEC_WELLS.length];
            return (
              <div
                data-hero-stagger
                key={spec.label}
                className="flex items-start gap-3.5 rounded-2xl bg-white/75 p-4 border border-[#172554]/6 backdrop-blur-sm transition-all duration-200 hover:bg-white hover:shadow-[0_14px_30px_-20px_rgba(23,37,84,0.2)]"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${well}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <p className="text-xs font-medium text-[#172554]/58">{spec.label}</p>
                  <p className="font-mono text-base font-bold tracking-tight text-[#172554] tabular-nums">
                    {spec.value}
                  </p>
                  <p className="text-xs text-[#172554]/60">{spec.note}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
