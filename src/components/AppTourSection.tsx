import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bookmark,
  Camera,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  PenTool,
  Play,
  Sliders,
  Square,
} from 'lucide-react';
import {
  APP_SCREENSHOTS,
  TOUR_CHAPTERS,
  type AudioOption,
  type CameraLensOption,
  type FacecamShapeOption,
  type FrameRateOption,
  type ResolutionOption,
} from '../data/kaptoraData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { useLanguage } from '../i18n/LanguageContext';

interface AppTourSectionProps {
  onInspectScreen: (screenshotId: string) => void;
}

const RESOLUTIONS: ResolutionOption[] = ['720p HD', '1080p FHD', 'Native'];
const FRAME_RATES: FrameRateOption[] = ['30fps', '60fps'];
const AUDIO_MODES: AudioOption[] = ['No Audio', 'Mic Only', 'Internal + Mic'];
const FACECAM_SHAPES: FacecamShapeOption[] = ['Circle', 'Rounded', 'Portrait'];
const LENSES: CameraLensOption[] = ['Front', 'Back'];

export function AppTourSection({ onInspectScreen }: AppTourSectionProps) {
  const { t } = useLanguage();
  const [stepIndex, setStepIndex] = useState(0);
  const [resolution, setResolution] = useState<ResolutionOption>('1080p FHD');
  const [fps, setFps] = useState<FrameRateOption>('60fps');
  const [audio, setAudio] = useState<AudioOption>('Internal + Mic');
  const [lens, setLens] = useState<CameraLensOption>('Front');
  const [facecamShape, setFacecamShape] = useState<FacecamShapeOption>('Circle');
  const [floatingPaused, setFloatingPaused] = useState(false);
  const [bookmarkCount, setBookmarkCount] = useState(2);

  const chapter = TOUR_CHAPTERS[stepIndex];
  const chapterCopy = t.tour.chapters[stepIndex];
  const screenshot =
    APP_SCREENSHOTS.find((item) => item.id === chapter.screenshotId) ?? APP_SCREENSHOTS[0];

  const estimatedSize = useMemo(() => {
    const baseByRes: Record<ResolutionOption, number> = {
      '720p HD': 24,
      '1080p FHD': 45,
      Native: 62,
    };
    const fpsFactor = fps === '60fps' ? 1.35 : 1;
    const audioAdd = audio === 'No Audio' ? 0 : audio === 'Mic Only' ? 2 : 4;
    return Math.round(baseByRes[resolution] * fpsFactor + audioAdd);
  }, [resolution, fps, audio]);

  const handlePrev = () => {
    setStepIndex((prev) => (prev === 0 ? TOUR_CHAPTERS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setStepIndex((prev) => (prev === TOUR_CHAPTERS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="tour"
      className="studio-dark-band relative overflow-hidden py-24 lg:py-32 text-white"
    >
      {/* Subtle architectural curved accent line across dark cinema band */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[420px] w-[760px] opacity-25"
        viewBox="0 0 760 420"
        fill="none"
      >
        <path
          d="M-30 280C160 120 380 390 590 190C670 112 720 132 790 60"
          stroke="url(#darkWave)"
          strokeWidth="1.4"
        />
        <path
          d="M-30 320C180 155 400 420 610 225C685 152 735 170 790 105"
          stroke="url(#darkWave)"
          strokeWidth="1.1"
          opacity="0.65"
        />
        <defs>
          <linearGradient id="darkWave" x1="0" y1="0" x2="760" y2="300" gradientUnits="userSpaceOnUse">
            <stop stopColor="#08C8F0" />
            <stop offset="0.55" stopColor="#2563EB" />
            <stop offset="1" stopColor="#7029E8" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#38BDF8]">
              {t.tour.kicker}
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.2vw,2.8rem)] font-extrabold leading-tight tracking-[-0.028em] text-white text-balance">
              {t.tour.title}
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={handlePrev}
              className="studio-glass-dark inline-flex h-11 w-11 items-center justify-center rounded-xl text-white transition-colors hover:bg-white/15"
              aria-label="Previous tour step"
            >
              <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
            </motion.button>
            <span
              dir="ltr"
              className="min-w-[3.75rem] text-center font-mono text-sm font-medium text-white/80 tabular-nums"
            >
              {String(stepIndex + 1).padStart(2, '0')} / {String(TOUR_CHAPTERS.length).padStart(2, '0')}
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={handleNext}
              className="studio-glass-dark inline-flex h-11 w-11 items-center justify-center rounded-xl text-white transition-colors hover:bg-white/15"
              aria-label="Next tour step"
            >
              <ChevronRight className="h-5 w-5 rtl:rotate-180" />
            </motion.button>
          </div>
        </Reveal>

        {/* Glassmorphic chapter tabs with sliding luminous gradient */}
        <div
          className="studio-glass-dark mt-8 grid grid-cols-2 gap-2 rounded-2xl p-1.5 md:grid-cols-4"
          role="tablist"
          aria-label="Kaptora app tour steps"
        >
          {TOUR_CHAPTERS.map((item, idx) => {
            const isActive = idx === stepIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setStepIndex(idx)}
                className={`relative flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap ${
                  isActive ? 'text-white' : 'text-white/70 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="tourActiveTab"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-xl kaptora-gradient shadow-lg shadow-[#08C8F0]/25"
                  />
                )}
                <span
                  className={`relative z-10 font-mono text-xs ${
                    isActive ? 'text-white/90' : 'text-[#38BDF8]'
                  }`}
                >
                  {item.index}
                </span>
                <span className="relative z-10 truncate">{t.tour.chapters[idx].label}</span>
              </button>
            );
          })}
        </div>

        {/* Active step content */}
        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-[#38BDF8] tracking-wide">
                    {t.tour.chapterLabel} {chapter.index} · {chapterCopy.label}
                  </p>
                  <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl text-balance">
                    {chapterCopy.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-white/78">
                    {chapterCopy.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 border-t border-white/12 pt-6">
                  {chapterCopy.highlights.map((hl) => (
                    <div key={hl.heading} className="space-y-1.5">
                      <h4 className="text-sm font-bold text-white">{hl.heading}</h4>
                      <p className="text-sm leading-relaxed text-white/72">{hl.detail}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Dark frosted studio configurator */}
            <div className="studio-glass-dark rounded-3xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-white">
                  <Sliders className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                  {t.tour.trySettings}
                </span>
                <p dir="ltr" className="font-mono text-xs text-white/75 tabular-nums">
                  {resolution} · {fps} · ~{estimatedSize} MB/min
                </p>
              </div>

              {chapter.controlMode === 'floating' ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#091026]/80 px-4 py-3 border border-white/12">
                    <div
                      dir="ltr"
                      className="flex items-center gap-2 font-mono text-sm font-semibold text-white tabular-nums"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full transition-colors"
                        style={{ backgroundColor: floatingPaused ? '#94A3B8' : '#F43F5E' }}
                        aria-hidden="true"
                      />
                      <span>{floatingPaused ? 'PAUSED 01:24' : 'REC 01:24'}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setFloatingPaused((p) => !p)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white border border-white/15 hover:bg-white/20"
                        aria-label={floatingPaused ? 'Resume preview session' : 'Pause preview session'}
                      >
                        {floatingPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                      </motion.button>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setBookmarkCount((c) => c + 1)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#38BDF8] border border-white/15 hover:bg-white/20"
                        aria-label="Drop a bookmark marker"
                      >
                        <Bookmark className="h-4 w-4" />
                      </motion.button>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onInspectScreen('floating-tools')}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white border border-white/15 hover:bg-white/20"
                        aria-label="Open drawing studio screenshot"
                      >
                        <PenTool className="h-4 w-4" />
                      </motion.button>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                          setFloatingPaused(false);
                          setBookmarkCount(2);
                        }}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F43F5E]/20 text-[#FB7185] border border-[#F43F5E]/30 hover:bg-[#F43F5E]/30"
                        aria-label="Reset floating bar preview"
                      >
                        <Square className="h-3.5 w-3.5 fill-current" />
                      </motion.button>
                    </div>
                  </div>
                  <p className="text-xs text-white/70">
                    {t.tour.simulatedNote}{' '}
                    <span className="font-mono font-medium text-white tabular-nums">
                      {bookmarkCount}
                    </span>{' '}
                    {t.tour.bookmarksWord}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-white/72">{t.tour.resolution}</span>
                      <div className="flex flex-wrap gap-1.5">
                        {RESOLUTIONS.map((item) => (
                          <motion.button
                            key={item}
                            type="button"
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setResolution(item)}
                            className={`rounded-xl px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                              resolution === item
                                ? 'bg-[#08C8F0] text-[#0D1633] shadow-sm'
                                : 'bg-white/10 text-white/80 hover:bg-white/18 hover:text-white'
                            }`}
                          >
                            {item}
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-white/72">{t.tour.frameRate}</span>
                      <div className="flex flex-wrap gap-1.5">
                        {FRAME_RATES.map((item) => (
                          <motion.button
                            key={item}
                            type="button"
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFps(item)}
                            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                              fps === item
                                ? 'bg-[#7029E8] text-white shadow-sm'
                                : 'bg-white/10 text-white/80 hover:bg-white/18 hover:text-white'
                            }`}
                          >
                            {item}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-white/72">{t.tour.audioSource}</span>
                      <div className="flex flex-wrap gap-1.5">
                        {AUDIO_MODES.map((item) => (
                          <motion.button
                            key={item}
                            type="button"
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setAudio(item)}
                            className={`rounded-xl px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                              audio === item
                                ? 'bg-white text-[#0D1633] shadow-sm'
                                : 'bg-white/10 text-white/80 hover:bg-white/18 hover:text-white'
                            }`}
                          >
                            {t.tour.audioOptions[item]}
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/72">
                        <Camera className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                        {t.tour.facecam} ({t.tour.lensOptions[lens]})
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {LENSES.map((item) => (
                          <motion.button
                            key={item}
                            type="button"
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setLens(item)}
                            className={`rounded-xl px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                              lens === item
                                ? 'bg-[#7029E8] text-white shadow-sm'
                                : 'bg-white/10 text-white/80 hover:bg-white/18 hover:text-white'
                            }`}
                          >
                            {t.tour.lensOptions[item]}
                          </motion.button>
                        ))}
                        {FACECAM_SHAPES.map((item) => (
                          <motion.button
                            key={item}
                            type="button"
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFacecamShape(item)}
                            className={`rounded-xl px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                              facecamShape === item
                                ? 'bg-[#2563EB] text-white shadow-sm'
                                : 'bg-white/10 text-white/80 hover:bg-white/18 hover:text-white'
                            }`}
                          >
                            {t.features.shapes[item]}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-white/65">
                    {t.tour.savedLocally} · {t.tour.audioOptions[audio]} · {t.tour.lensOptions[lens]} (
                    {t.features.shapes[facecamShape]} {t.tour.cameraCrop}) · {t.tour.zeroCloud}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right: Glowing framed real Kaptora screenshot */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#7029E8]/45 via-[#2563EB]/35 to-[#08C8F0]/40 blur-3xl"
            />
            <button
              type="button"
              onClick={() => onInspectScreen(screenshot.id)}
              className="group relative w-full max-w-[330px] overflow-hidden rounded-[30px] bg-white/95 p-2 shadow-[0_32px_90px_-20px_rgba(8,200,240,0.28)] ring-1 ring-white/25 transition-transform duration-200 hover:-translate-y-1"
              aria-label={`Zoom in on ${screenshot.title}`}
            >
              <div className="relative overflow-hidden rounded-[23px] bg-[#F7F9FF]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={screenshot.src}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ResilientImage
                      src={screenshot.src}
                      alt={screenshot.alt}
                      fallbackTitle={screenshot.title}
                      className="aspect-[9/16] w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <span className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#172554] shadow-md backdrop-blur-sm transition-transform duration-150 group-hover:scale-105">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
