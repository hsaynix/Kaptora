import {
  Check,
  Clock,
  FolderOpen,
  Globe,
  HardDrive,
  Minus,
  ShieldCheck,
  Smartphone,
  Video,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

const REQ_ICONS = [Smartphone, Video, FolderOpen, Clock, Globe, HardDrive] as const;
const REQ_WELLS = [
  'icon-well-blue',
  'icon-well-purple',
  'icon-well-cyan',
  'icon-well-purple',
  'icon-well-blue',
  'icon-well-cyan',
] as const;

export function WhyKaptoraSection() {
  const { t } = useLanguage();

  return (
    <section id="compare" className="bg-white py-24 lg:py-28 border-t border-[#172554]/6">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#7029E8]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>{t.why.kicker}</span>
          </div>
          <h2 className="mt-3 text-[clamp(1.9rem,3.1vw,2.75rem)] font-extrabold leading-tight tracking-[-0.028em] text-[#172554] text-balance">
            {t.why.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#172554]/72">{t.why.subtitle}</p>
        </Reveal>

        {/* Clean comparison table (Step 5) */}
        <Reveal delayMs={60} className="mt-10">
          <div className="overflow-x-auto rounded-3xl border border-[#172554]/8 bg-white shadow-[0_20px_50px_-30px_rgba(23,37,84,0.18)]">
            <table className="w-full min-w-[600px] border-collapse text-start">
              <thead>
                <tr className="border-b border-[#172554]/8 bg-[#F7F9FF]">
                  <th className="px-6 py-4 text-start text-xs font-semibold text-[#172554]/60">
                    {t.why.colFeature}
                  </th>
                  <th className="px-6 py-4 text-start text-sm font-bold text-[#2563EB]">
                    {t.why.colKaptora}
                  </th>
                  <th className="px-6 py-4 text-start text-xs font-semibold text-[#172554]/55">
                    {t.why.colTypical}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#172554]/6">
                {t.why.rows.map((row) => (
                  <tr
                    key={row.feature}
                    className="transition-colors hover:bg-[#F7F9FF]/60"
                  >
                    <td className="px-6 py-4 text-sm font-semibold text-[#172554]">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#172554]">
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/12 text-[#2563EB]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{row.kaptora}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-2 text-sm text-[#172554]/58">
                        <Minus className="h-4 w-4 shrink-0 text-[#172554]/35" aria-hidden="true" />
                        <span>{row.typical}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* System requirements & release details (Step 6) */}
        <Reveal delayMs={100} className="mt-14">
          <div className="flex items-center justify-between gap-4 border-t border-[#172554]/8 pt-10">
            <h3 className="text-lg font-bold tracking-tight text-[#172554] sm:text-xl">
              {t.why.reqsTitle}
            </h3>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.why.reqs.map((req, idx) => {
              const Icon = REQ_ICONS[idx % REQ_ICONS.length];
              const well = REQ_WELLS[idx % REQ_WELLS.length];
              return (
                <div
                  key={req.label}
                  className="flex items-center gap-3.5 rounded-2xl bg-[#F7F9FF] p-4 border border-[#172554]/6 transition-all duration-200 hover:bg-white hover:shadow-md"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${well}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#172554]/58">{req.label}</p>
                    <p className="text-sm font-bold text-[#172554] truncate">{req.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
