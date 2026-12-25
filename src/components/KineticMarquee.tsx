import {
  Camera,
  FolderLock,
  Mic,
  PenTool,
  Scissors,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const ICONS = [Video, Mic, PenTool, Camera, Scissors, ShieldCheck, FolderLock];

export function KineticMarquee() {
  const { t } = useLanguage();
  const items = t.marquee.map((label, idx) => ({
    label,
    icon: ICONS[idx % ICONS.length],
  }));
  const repeated = [...items, ...items];

  return (
    <div
      dir="ltr"
      className="marquee-wrap relative overflow-hidden border-y border-[#172554]/8 bg-white py-4"
      aria-label="Key Kaptora capabilities"
    >
      {/* Soft edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-28"
      />

      <div className="marquee-track items-center gap-10 pr-10">
        {repeated.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.label}-${idx}`}
              className="flex items-center gap-2.5 text-sm font-semibold text-[#172554]/78 whitespace-nowrap shrink-0"
            >
              <Icon className="h-4 w-4 text-[#2563EB] shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="ml-6 text-[#172554]/20 font-normal"
              >
                /
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
