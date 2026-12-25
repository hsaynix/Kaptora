import {
  FileText,
  HardDriveDownload,
  Layers,
  Lock,
  Scale,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { KAPTORA_ASSETS } from '../data/kaptoraData';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';
import { useLanguage } from '../i18n/LanguageContext';

interface PrivacySectionProps {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onInspectScreen: (screenshotId: string) => void;
}

const ICONS = [Lock, Layers, HardDriveDownload, Trash2] as const;
const WELLS = ['icon-well-purple', 'icon-well-blue', 'icon-well-cyan', 'icon-well-blue'] as const;

export function PrivacySection({
  onOpenPrivacy,
  onOpenTerms,
  onInspectScreen,
}: PrivacySectionProps) {
  const { t } = useLanguage();

  return (
    <section id="privacy" className="studio-dot-grid py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5 relative flex justify-center lg:justify-start order-2 lg:order-1">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#08C8F0]/22 via-[#2563EB]/16 to-[#7029E8]/20 blur-3xl"
            />
            <div className="relative p-4">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 h-6 w-6 rounded-tl-xl border-l-2 border-t-2 border-[#08C8F0]/55"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-6 w-6 rounded-tr-xl border-r-2 border-t-2 border-[#7029E8]/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-6 w-6 rounded-bl-xl border-b-2 border-l-2 border-[#2563EB]/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 rounded-br-xl border-b-2 border-r-2 border-[#08C8F0]/55"
              />
              <button
                type="button"
                onClick={() => onInspectScreen('privacy-device')}
                className="group relative w-full max-w-[300px] overflow-hidden rounded-[28px] bg-white p-2 shadow-[0_28px_70px_-24px_rgba(23,37,84,0.25)] ring-1 ring-[#172554]/8 transition-transform duration-200 hover:-translate-y-1 animate-float-slow"
                aria-label="Inspect Kaptora privacy settings screen"
              >
                <ResilientImage
                  src={KAPTORA_ASSETS.privacyScreen}
                  alt="Kaptora 100% private and on-device settings screen"
                  fallbackTitle="On-device privacy"
                  className="aspect-[9/16] w-full rounded-[22px] object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                />
              </button>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7 space-y-8 order-1 lg:order-2" delayMs={100}>
            <div>
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0284C7]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t.privacy.kicker}</span>
              </div>
              <h2 className="mt-3 text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-tight tracking-[-0.025em] text-[#172554] text-balance">
                {t.privacy.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#172554]/72">
                {t.privacy.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 border-t border-[#172554]/8 pt-8">
              {t.privacy.items.map((item, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                const well = WELLS[idx % WELLS.length];
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-white p-5 border border-[#172554]/6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-20px_rgba(23,37,84,0.2)]"
                  >
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${well}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3.5 text-sm font-bold text-[#172554]">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#172554]/68">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#172554] border border-[#172554]/12 transition-colors hover:border-[#2563EB]/40 hover:text-[#2563EB]"
              >
                <FileText className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>{t.privacy.readPolicy}</span>
              </button>

              <button
                type="button"
                onClick={onOpenTerms}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#172554] border border-[#172554]/12 transition-colors hover:border-[#7029E8]/40 hover:text-[#7029E8]"
              >
                <Scale className="h-4 w-4 text-[#7029E8]" aria-hidden="true" />
                <span>{t.privacy.readTerms}</span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
