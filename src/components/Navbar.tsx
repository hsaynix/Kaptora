import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Clock, Globe, Menu, X } from 'lucide-react';
import { KAPTORA_ASSETS } from '../data/kaptoraData';
import { useLanguage } from '../i18n/LanguageContext';

interface NavbarProps {
  onOpenDownload: () => void;
  onNavigateHome?: (hash?: string) => void;
}

export function Navbar({ onOpenDownload, onNavigateHome }: NavbarProps) {
  const { lang, toggleLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { label: t.nav.features, href: '#features' },
    { label: t.nav.tour, href: '#tour' },
    { label: t.nav.compare, href: '#compare' },
    { label: t.nav.faq, href: '#faq' },
    { label: t.nav.developer, href: '#developer' },
  ];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white/92 backdrop-blur-md border-b border-[#172554]/8 shadow-[0_8px_24px_-18px_rgba(23,37,84,0.18)]'
          : 'bg-[#F7F9FF]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 sm:gap-8 px-5 sm:px-8">
        <a
          href="#top"
          onClick={(e) => {
            if (onNavigateHome) {
              e.preventDefault();
              onNavigateHome('#top');
            }
          }}
          className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-[#172554] whitespace-nowrap shrink-0"
          aria-label="Kaptora home"
        >
          <img
            src={KAPTORA_ASSETS.logoMark}
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 rounded-lg object-contain transition-transform duration-200 hover:scale-105"
          />
          <span>Kaptora</span>
        </a>

        <nav
          className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium text-[#172554]/75"
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                if (onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome(link.href);
                }
              }}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#172554] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-left rtl:after:origin-right after:scale-x-0 after:bg-[#2563EB] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'en' ? 'Switch language to Arabic' : 'Switch language to English'}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#172554]/12 bg-white px-3 text-xs font-bold text-[#172554] transition-colors hover:border-[#2563EB]/40 hover:text-[#2563EB] whitespace-nowrap shrink-0"
          >
            <Globe className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            <span>{lang === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            onClick={onOpenDownload}
            className="cta-sheen hidden sm:inline-flex items-center justify-center gap-2 rounded-xl kaptora-gradient px-4 lg:px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#2563EB]/20 whitespace-nowrap shrink-0"
          >
            <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.soonShort}</span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#172554]/10 bg-white text-[#172554] md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Hairline scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full origin-left rtl:origin-right kaptora-gradient"
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#172554]/8 bg-white px-5 pb-5 pt-3 shadow-lg md:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    setMobileOpen(false);
                    if (onNavigateHome) {
                      e.preventDefault();
                      onNavigateHome(link.href);
                    }
                  }}
                  className="rounded-xl px-3 py-3 text-base font-medium text-[#172554] transition-colors hover:bg-[#F7F9FF]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDownload();
                }}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl kaptora-gradient px-5 py-3 text-sm font-semibold text-white"
              >
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>{t.nav.soonLong}</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
