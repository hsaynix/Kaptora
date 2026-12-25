import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { APP_SCREENSHOTS } from '../data/kaptoraData';
import { ResilientImage } from './ResilientImage';
import { useLanguage } from '../i18n/LanguageContext';

interface LightboxModalProps {
  activeScreenshotId: string | null;
  onClose: () => void;
  onChange: (screenshotId: string) => void;
}

export function LightboxModal({ activeScreenshotId, onClose, onChange }: LightboxModalProps) {
  const { t } = useLanguage();
  const currentIndex = activeScreenshotId
    ? APP_SCREENSHOTS.findIndex((item) => item.id === activeScreenshotId)
    : -1;

  const isOpen = currentIndex >= 0;
  const activeScreen = isOpen ? APP_SCREENSHOTS[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        const nextIndex = (currentIndex + 1) % APP_SCREENSHOTS.length;
        onChange(APP_SCREENSHOTS[nextIndex].id);
      } else if (event.key === 'ArrowLeft') {
        const prevIndex = (currentIndex - 1 + APP_SCREENSHOTS.length) % APP_SCREENSHOTS.length;
        onChange(APP_SCREENSHOTS[prevIndex].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, onClose, onChange]);

  const goPrev = () => {
    const prevIndex = (currentIndex - 1 + APP_SCREENSHOTS.length) % APP_SCREENSHOTS.length;
    onChange(APP_SCREENSHOTS[prevIndex].id);
  };

  const goNext = () => {
    const nextIndex = (currentIndex + 1) % APP_SCREENSHOTS.length;
    onChange(APP_SCREENSHOTS[nextIndex].id);
  };

  return (
    <AnimatePresence>
      {activeScreen && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#172554]/80 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeScreen.title}
          onClick={onClose}
        >
          <motion.div
            key="lightbox-card"
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl md:flex-row"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#172554] border border-[#172554]/10 hover:bg-[#F7F9FF]"
              aria-label="Close screenshot viewer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex flex-1 items-center justify-center bg-[#F7F9FF] p-5 sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeScreen.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ResilientImage
                    src={activeScreen.src}
                    alt={activeScreen.alt}
                    fallbackTitle={activeScreen.title}
                    loading="eager"
                    className="max-h-[68vh] w-auto rounded-[20px] shadow-lg object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={goPrev}
                className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl bg-white/95 text-[#172554] shadow-md border border-[#172554]/10 hover:text-[#2563EB]"
                aria-label="Previous screenshot"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={goNext}
                className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-xl bg-white/95 text-[#172554] shadow-md border border-[#172554]/10 hover:text-[#2563EB]"
                aria-label="Next screenshot"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>

            <div className="flex w-full flex-col justify-between gap-6 p-6 md:w-80 md:p-8">
              <div className="space-y-3 pe-8 md:pe-0">
                <p dir="ltr" className="font-mono text-xs font-medium text-[#2563EB] tabular-nums text-start">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(APP_SCREENSHOTS.length).padStart(2, '0')} · {t.gallery.categories[activeScreen.category]}
                </p>
                <h3 className="text-xl font-bold tracking-tight text-[#172554]">
                  {activeScreen.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#172554]/72">{activeScreen.caption}</p>
                <p dir="ltr" className="pt-2 font-mono text-xs text-[#172554]/55 tabular-nums text-start">
                  {activeScreen.meta}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-[#172554]/8 pt-4">
                <span className="text-xs text-[#172554]/55">{t.gallery.arrowHint}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
