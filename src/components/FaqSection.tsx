import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';
import { Reveal } from './Reveal';
import { useLanguage } from '../i18n/LanguageContext';

interface FaqSectionProps {
  onOpenSupport: () => void;
}

export function FaqSection({ onOpenSupport }: FaqSectionProps) {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(t.faq.items[0].id);

  return (
    <section id="faq" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="text-sm font-semibold text-[#7029E8]">{t.faq.kicker}</p>
          <h2 className="mt-3 text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-tight tracking-[-0.025em] text-[#172554] text-balance">
            {t.faq.title}
          </h2>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="mt-12 space-y-3">
            {t.faq.items.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? 'border-[#2563EB]/25 bg-[#F7F9FF]/70 shadow-[0_14px_30px_-24px_rgba(37,99,235,0.28)]'
                      : 'border-[#172554]/8 bg-white hover:border-[#172554]/18'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-start text-base font-semibold text-[#172554] sm:px-6 sm:text-lg"
                  >
                    <span>{item.question}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isOpen
                          ? 'bg-[#2563EB]/10 text-[#2563EB]'
                          : 'bg-[#F7F9FF] text-[#172554]/55'
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pe-12 text-sm leading-relaxed text-[#172554]/74 sm:px-6 sm:pb-6 sm:text-base">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 text-sm text-[#172554]/68">
          <MessageCircleQuestion className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
          <span>{t.faq.morePrefix}</span>
          <button
            type="button"
            onClick={onOpenSupport}
            className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#7029E8]"
          >
            {t.faq.contactLink}
          </button>
        </div>
      </div>
    </section>
  );
}
