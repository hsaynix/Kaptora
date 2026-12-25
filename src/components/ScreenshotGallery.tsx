import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { APP_SCREENSHOTS, type ScreenCategory } from '../data/kaptoraData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { useLanguage } from '../i18n/LanguageContext';

interface ScreenshotGalleryProps {
  onSelectScreenshot: (screenshotId: string) => void;
}

const CATEGORIES: ScreenCategory[] = ['All', 'Recording', 'Library', 'Settings', 'Privacy'];

export function ScreenshotGallery({ onSelectScreenshot }: ScreenshotGalleryProps) {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<ScreenCategory>('All');

  const visibleScreens =
    activeCategory === 'All'
      ? APP_SCREENSHOTS
      : APP_SCREENSHOTS.filter((screen) => screen.category === activeCategory);

  return (
    <section id="screenshots" className="studio-soft-mesh py-24 lg:py-32 border-b border-[#172554]/6">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#2563EB]">{t.gallery.kicker}</p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.1vw,2.75rem)] font-extrabold leading-tight tracking-[-0.028em] text-[#172554] text-balance">
              {t.gallery.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#172554]/72">
              {t.gallery.subtitle}
            </p>
          </div>

          {/* Interactive category filter controls with sliding white indicator */}
          <div
            className="flex flex-wrap items-center gap-1 rounded-2xl bg-white/90 p-1.5 border border-[#172554]/8 shadow-sm backdrop-blur-sm"
            role="group"
            aria-label="Filter screenshots by category"
          >
            {CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? 'text-white' : 'text-[#172554]/65 hover:text-[#172554]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="galleryActiveFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl kaptora-gradient shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{t.gallery.categories[category]}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleScreens.map((screen, index) => (
              <motion.button
                key={screen.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onSelectScreenshot(screen.id)}
                className={`studio-card-glow group flex h-full w-full flex-col text-start rounded-3xl bg-white p-3 border border-[#172554]/8 hover:-translate-y-1.5 ${
                  index % 2 === 1 ? 'lg:translate-y-5' : ''
                }`}
              >
                <div className="relative overflow-hidden rounded-[20px] bg-white">
                  <ResilientImage
                    src={screen.src}
                    alt={screen.alt}
                    fallbackTitle={screen.title}
                    className="aspect-[9/16] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-[#172554] opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="px-1.5 pb-1 pt-4 space-y-1">
                  <p className="font-mono text-xs text-[#172554]/55 tabular-nums">
                    {t.gallery.categories[screen.category]} · {screen.meta}
                  </p>
                  <h3 className="text-base font-bold leading-snug text-[#172554]">
                    {screen.title}
                  </h3>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
