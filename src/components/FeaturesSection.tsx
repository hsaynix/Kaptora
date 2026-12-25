import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Camera,
  FolderOpen,
  Mic,
  PenTool,
  Scissors,
  SlidersHorizontal,
  Video,
  Volume2,
} from 'lucide-react';
import {
  DRAWING_SWATCHES,
  KAPTORA_ASSETS,
  type FacecamShapeOption,
} from '../data/kaptoraData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { useLanguage } from '../i18n/LanguageContext';

interface FeaturesSectionProps {
  onInspectScreen: (screenshotId: string) => void;
}

const FACECAM_SHAPES: { label: FacecamShapeOption; className: string }[] = [
  { label: 'Circle', className: 'h-20 w-20 rounded-full' },
  { label: 'Rounded', className: 'h-20 w-20 rounded-2xl' },
  { label: 'Portrait', className: 'h-24 w-[72px] rounded-2xl' },
];

export function FeaturesSection({ onInspectScreen }: FeaturesSectionProps) {
  const { t } = useLanguage();
  const [activeSwatch, setActiveSwatch] = useState<string>(DRAWING_SWATCHES[0].hex);
  const [activeShape, setActiveShape] = useState<FacecamShapeOption>('Circle');

  const currentShape =
    FACECAM_SHAPES.find((shape) => shape.label === activeShape) ?? FACECAM_SHAPES[0];

  return (
    <section id="features" className="studio-dot-grid py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold text-[#2563EB]">{t.features.kicker}</p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.1vw,2.75rem)] font-extrabold leading-tight tracking-[-0.028em] text-[#172554] text-balance">
            {t.features.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#172554]/72">
            {t.features.subtitle}
          </p>
        </Reveal>

        {/* Asymmetric bento layout */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 01: Wide */}
          <Reveal className="lg:col-span-7" delayMs={40}>
            <article className="soft-card studio-card-glow h-full rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-8 sm:flex-row sm:items-center bg-gradient-to-br from-white via-white to-[#F3F0FF]/80">
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="icon-well-purple flex h-11 w-11 items-center justify-center rounded-2xl shrink-0">
                    <Video className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-xs font-semibold text-[#7029E8]">
                    {t.features.card1Index}
                  </p>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-[#172554]">
                  {t.features.card1Title}
                </h3>
                <p className="text-sm leading-relaxed text-[#172554]/72 sm:text-base">
                  {t.features.card1Body}
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-semibold text-[#172554]/78">
                  <span className="inline-flex items-center gap-1.5">
                    <Volume2 className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    {t.features.card1Tag1}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mic className="h-4 w-4 text-[#7029E8]" aria-hidden="true" />
                    {t.features.card1Tag2}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onInspectScreen('onboarding-capture')}
                className="group w-full max-w-[185px] shrink-0 overflow-hidden rounded-[22px] bg-[#F7F9FF] p-1.5 ring-1 ring-[#172554]/8 self-center"
                aria-label="Open 60fps capture screenshot"
              >
                <ResilientImage
                  src={KAPTORA_ASSETS.onboardingCapture}
                  alt="Kaptora crisp screen recording at 60fps screen"
                  fallbackTitle="60fps Capture"
                  className="aspect-[9/16] w-full rounded-[17px] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
            </article>
          </Reveal>

          {/* Card 02: Interactive ink swatch preview */}
          <Reveal className="lg:col-span-5" delayMs={110}>
            <article className="soft-card studio-card-glow h-full rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6 bg-gradient-to-br from-white via-white to-[#EEF4FF]/90">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="icon-well-blue flex h-11 w-11 items-center justify-center rounded-2xl shrink-0">
                    <PenTool className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-xs font-semibold text-[#2563EB]">
                    {t.features.card2Index}
                  </p>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-[#172554]">
                  {t.features.card2Title}
                </h3>
                <p className="text-sm leading-relaxed text-[#172554]/72">
                  {t.features.card2Body}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F7F9FF] p-5 border border-[#172554]/6">
                <div className="flex items-center justify-between text-xs font-medium text-[#172554]/60">
                  <span className="inline-flex items-center gap-1.5">
                    <PenTool className="h-3.5 w-3.5 text-[#172554]" aria-hidden="true" />
                    {t.features.card2InkLabel}
                  </span>
                  <span className="font-mono tabular-nums" dir="ltr">
                    {activeSwatch.toUpperCase()}
                  </span>
                </div>

                <svg
                  viewBox="0 0 260 64"
                  className="mt-3 h-14 w-full"
                  aria-hidden="true"
                  fill="none"
                >
                  <motion.path
                    key={activeSwatch}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    d="M12 44 C56 12, 108 58, 158 26 C188 8, 214 28, 246 18"
                    stroke={activeSwatch}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <circle cx="246" cy="18" r="5" fill={activeSwatch} />
                </svg>

                <div
                  className="mt-3 flex items-center gap-2.5"
                  role="group"
                  aria-label="Drawing ink colors"
                >
                  {DRAWING_SWATCHES.map((swatch) => {
                    const selected = swatch.hex === activeSwatch;
                    return (
                      <motion.button
                        key={swatch.hex}
                        type="button"
                        whileTap={{ scale: 0.9 }}
                        whileHover={{ scale: 1.12 }}
                        onClick={() => setActiveSwatch(swatch.hex)}
                        aria-label={`Select ${swatch.name} ink`}
                        aria-pressed={selected}
                        className={`h-8 w-8 rounded-full ${
                          selected
                            ? 'ring-2 ring-[#172554] ring-offset-2 ring-offset-[#F7F9FF]'
                            : ''
                        }`}
                        style={{ backgroundColor: swatch.hex }}
                      />
                    );
                  })}
                </div>
              </div>
            </article>
          </Reveal>

          {/* Card 03: Interactive facecam shape preview */}
          <Reveal className="lg:col-span-5" delayMs={60}>
            <article className="soft-card studio-card-glow h-full rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6 bg-gradient-to-br from-white via-white to-[#ECFEFF]/85">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="icon-well-cyan flex h-11 w-11 items-center justify-center rounded-2xl shrink-0">
                    <Camera className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-xs font-semibold text-[#0284C7]">
                    {t.features.card3Index}
                  </p>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-[#172554]">
                  {t.features.card3Title}
                </h3>
                <p className="text-sm leading-relaxed text-[#172554]/72">
                  {t.features.card3Body}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F7F9FF] p-5 border border-[#172554]/6">
                <div className="flex h-28 items-center justify-center">
                  <motion.div
                    layout
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className={`flex items-center justify-center kaptora-gradient text-white shadow-lg shadow-[#2563EB]/25 ${currentShape.className}`}
                  >
                    <Camera className="h-7 w-7" aria-hidden="true" />
                  </motion.div>
                </div>

                <div
                  className="mt-4 grid grid-cols-3 gap-1 rounded-xl bg-white p-1 border border-[#172554]/8"
                  role="group"
                  aria-label="Preview facecam shape"
                >
                  {FACECAM_SHAPES.map((shape) => {
                    const isActive = shape.label === activeShape;
                    return (
                      <button
                        key={shape.label}
                        type="button"
                        onClick={() => setActiveShape(shape.label)}
                        className={`relative rounded-lg py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                          isActive
                            ? 'text-white'
                            : 'text-[#172554]/70 hover:text-[#172554]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="featureFacecamPill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-[#7029E8] shadow-sm"
                          />
                        )}
                        <span className="relative z-10">{t.features.shapes[shape.label]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </article>
          </Reveal>

          {/* Card 04: Wide */}
          <Reveal className="lg:col-span-7" delayMs={130}>
            <article className="soft-card studio-card-glow h-full rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-8 sm:flex-row sm:items-center bg-gradient-to-br from-white via-white to-[#EEF2FF]/90">
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="icon-well-blue flex h-11 w-11 items-center justify-center rounded-2xl shrink-0">
                    <FolderOpen className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-xs font-semibold text-[#2563EB]">
                    {t.features.card4Index}
                  </p>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-[#172554]">
                  {t.features.card4Title}
                </h3>
                <p className="text-sm leading-relaxed text-[#172554]/72 sm:text-base">
                  {t.features.card4Body}
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-semibold text-[#172554]/78">
                  <span className="inline-flex items-center gap-1.5">
                    <Scissors className="h-4 w-4 text-[#7029E8]" aria-hidden="true" />
                    {t.features.card4Tag1}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <SlidersHorizontal className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    {t.features.card4Tag2}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onInspectScreen('onboarding-trim')}
                className="group w-full max-w-[185px] shrink-0 overflow-hidden rounded-[22px] bg-[#F7F9FF] p-1.5 ring-1 ring-[#172554]/8 self-center"
                aria-label="Open on-device trimmer screenshot"
              >
                <ResilientImage
                  src={KAPTORA_ASSETS.onboardingTrim}
                  alt="Kaptora on-device MP4 trimmer and bookmarks screen"
                  fallbackTitle="MP4 Trimmer"
                  className="aspect-[9/16] w-full rounded-[17px] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
