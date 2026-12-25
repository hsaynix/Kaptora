import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  FileText,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { DEVELOPER_INFO, KAPTORA_ASSETS, SUPPORT_EMAIL } from '../data/kaptoraData';
import { useLanguage } from '../i18n/LanguageContext';

interface TermsOfServicePageProps {
  onBack: () => void;
  onOpenPrivacy: () => void;
  onOpenSupport: () => void;
}

export function TermsOfServicePage({
  onBack,
  onOpenPrivacy,
  onOpenSupport,
}: TermsOfServicePageProps) {
  const { isAr, t } = useLanguage();

  return (
    <div className="min-h-screen studio-soft-mesh">
      {/* Dark Studio Header */}
      <div className="studio-dark-band text-white">
        <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
          <button
            type="button"
            onClick={onBack}
            className="studio-glass-dark inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/15"
          >
            <ArrowLeft className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} aria-hidden="true" />
            <span>{t.legal.back}</span>
          </button>

          <div className="mt-8 flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 shadow-md">
              <img
                src={KAPTORA_ASSETS.logoMark}
                alt="Kaptora"
                width={36}
                height={36}
                className="h-9 w-9 object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#38BDF8]">
                Kaptora Screen Recorder · {isAr ? 'الشروط القانونية' : 'Legal'}
              </p>
              <h1 className="text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight tracking-[-0.03em] text-white">
                {t.legal.termsPageTitle}
              </h1>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/80">
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              <span>{t.legal.effectiveDate}</span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-white/30">
              ·
            </span>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              <span className="font-mono text-xs sm:text-sm" dir="ltr">
                {SUPPORT_EMAIL}
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Document Body */}
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16"
      >
        <div className="soft-card rounded-[32px] p-7 sm:p-12 space-y-8 text-[15px] leading-relaxed text-[#172554]/80 sm:text-base">
          <div className="flex flex-col gap-4 rounded-2xl bg-[#F7F9FF] p-5 border border-[#172554]/6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <FileText className="mt-0.5 h-5 w-5 text-[#7029E8] shrink-0" aria-hidden="true" />
              <p className="text-sm font-medium text-[#172554]">
                {isAr
                  ? 'باستخدامك لتطبيق Kaptora، فإنك توافق على شروط الاستخدام المحلية والبسيطة التالية.'
                  : 'By using Kaptora, you agree to these straightforward terms for local screen recording on Android.'}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenPrivacy}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#172554] border border-[#172554]/12 transition-colors hover:border-[#2563EB]/40 hover:text-[#2563EB] whitespace-nowrap shrink-0"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              <span>{t.footer.privacy}</span>
            </button>
          </div>

          {!isAr ? (
            <>
              <section className="space-y-2">
                <h2 className="text-xl font-bold tracking-tight text-[#172554]">
                  1. Acceptance of Terms
                </h2>
                <p>
                  These Terms of Service govern your use of <strong>Kaptora</strong>, an Android
                  screen recorder developed by <strong>{DEVELOPER_INFO.fullName}</strong> (
                  <strong>{DEVELOPER_INFO.brandHandle}</strong>). Installing or using the app
                  confirms that you agree to these terms.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold tracking-tight text-[#172554]">
                  2. Responsible &amp; Lawful Use
                </h2>
                <p>
                  You are solely responsible for the video, audio, and screenshots you capture with
                  Kaptora. You agree to respect copyright, privacy, confidentiality, and applicable
                  local laws — including obtaining consent whenever recording other people&apos;s
                  content, calls, or protected apps.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold tracking-tight text-[#172554]">
                  3. Ownership &amp; Local Storage
                </h2>
                <p>
                  You retain full ownership of all recordings, screenshots, and bookmarks created on
                  your device. Kaptora stores files locally in{' '}
                  <code className="rounded bg-[#F7F9FF] px-1.5 py-0.5 font-mono text-xs text-[#172554]">
                    Movies/Kaptora
                  </code>{' '}
                  and{' '}
                  <code className="rounded bg-[#F7F9FF] px-1.5 py-0.5 font-mono text-xs text-[#172554]">
                    Pictures/Kaptora
                  </code>{' '}
                  and never claims rights over or accesses your media.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold tracking-tight text-[#172554]">
                  4. Android Restrictions &amp; Optional Permissions
                </h2>
                <p>
                  Certain apps and protected streams block internal audio or screen capture at the
                  Android system level. Kaptora respects those OS restrictions. Optional features
                  such as Microphone audio, Notifications, Facecam, and Floating Controls require
                  your explicit permission grants.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold tracking-tight text-[#172554]">
                  5. Intellectual Property
                </h2>
                <p>
                  The Kaptora name, logo mark, visual interface, and app source code belong to{' '}
                  {DEVELOPER_INFO.fullName} ({DEVELOPER_INFO.brandHandle}). You may not reverse
                  engineer, redistribute, or republish Kaptora as a derivative product without
                  written permission.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold tracking-tight text-[#172554]">
                  6. Disclaimer &amp; Limitation of Liability
                </h2>
                <p>
                  Kaptora is provided &ldquo;as is&rdquo; without warranties of uninterrupted
                  operation across every Android device manufacturer or OS build. To the maximum
                  extent permitted by law, {DEVELOPER_INFO.brandHandle} is not liable for accidental
                  data loss, device storage limitations, or misuse of recorded material.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold tracking-tight text-[#172554]">
                  7. Changes &amp; Contact
                </h2>
                <p>
                  These terms may be updated as Kaptora adds new features. For questions about these
                  Terms of Service, email{' '}
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#7029E8]"
                  >
                    {SUPPORT_EMAIL}
                  </a>{' '}
                  or reach out via{' '}
                  <button
                    type="button"
                    onClick={onOpenSupport}
                    className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#7029E8]"
                  >
                    Support
                  </button>
                  .
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2">
                <h2 className="text-xl font-bold tracking-tight text-[#172554]">
                  1. قبول الشروط
                </h2>
                <p>
                  تحكم شروط الاستخدام هذه استخدامك لتطبيق <strong>Kaptora</strong> لتسجيل الشاشة
                  على أندرويد، المطوّر بواسطة <strong>{DEVELOPER_INFO.fullName}</strong> (
                  <strong>{DEVELOPER_INFO.brandHandle}</strong>). تثبيت التطبيق أو استخدامه يعني
                  موافقتك على هذه الشروط.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold tracking-tight text-[#172554]">
                  2. الاستخدام المسؤول والقانوني
                </h2>
                <p>
                  أنت وحدك المسؤول عن الفيديو والصوت واللقطات التي تسجلها عبر Kaptora. أنت توافق
                  على احترام حقوق النشر والخصوصية والقوانين المحلية المعمول بها، والحصول على إذن
                  عند تسجيل محتوى أو مكالمات تخص الآخرين.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold tracking-tight text-[#172554]">
                  3. الملكية والتخزين المحلي
                </h2>
                <p>
                  تحتفظ بكامل ملكية جميع التسجيلات واللقطات والإشارات المرجعية التي تنشئها. يحفظ
                  Kaptora الملفات محلياً في{' '}
                  <code
                    className="rounded bg-[#F7F9FF] px-1.5 py-0.5 font-mono text-xs text-[#172554]"
                    dir="ltr"
                  >
                    Movies/Kaptora
                  </code>{' '}
                  و{' '}
                  <code
                    className="rounded bg-[#F7F9FF] px-1.5 py-0.5 font-mono text-xs text-[#172554]"
                    dir="ltr"
                  >
                    Pictures/Kaptora
                  </code>{' '}
                  ولا يطّلع عليها أو يدّعي ملكيتها.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold tracking-tight text-[#172554]">
                  4. قيود أندرويد والصلاحيات الاختيارية
                </h2>
                <p>
                  بعض التطبيقات المحمية تمنع التقاط الصوت الداخلي أو تصوير الشاشة على مستوى نظام
                  أندرويد، ويلتزم Kaptora بتلك القيود. كما تتطلب الميزات الاختيارية (الميكروفون،
                  الإشعارات، كاميرا الوجه، والأيقونة العائمة) موافقتك الصريحة.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold tracking-tight text-[#172554]">
                  5. الملكية الفكرية للتطبيق
                </h2>
                <p>
                  اسم Kaptora والشعار والواجهة والشيفرة البرمجية مملوكة لـ{' '}
                  {DEVELOPER_INFO.fullName} ({DEVELOPER_INFO.brandHandle}). لا يُسمح بإعادة توزيع
                  التطبيق أو نسخه أو الهندسة العكسية له بدون إذن كتابي.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold tracking-tight text-[#172554]">
                  6. إخلاء المسؤولية وحدودها
                </h2>
                <p>
                  يُقدَّم التطبيق «كما هو» دون ضمان عمل متطابق على جميع الأجهزة وإصدارات أندرويد.
                  ولا يتحمل {DEVELOPER_INFO.brandHandle} مسؤولية فقدان البيانات العرضي أو نفاد
                  مساحة الجهاز أو سوء استخدام المواد المسجّلة.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-xl font-bold tracking-tight text-[#172554]">
                  7. التحديثات والتواصل
                </h2>
                <p>
                  قد يتم تحديث هذه الشروط مع إضافة ميزات جديدة. للاستفسار راسلنا على{' '}
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#7029E8]"
                    dir="ltr"
                  >
                    {SUPPORT_EMAIL}
                  </a>{' '}
                  أو عبر{' '}
                  <button
                    type="button"
                    onClick={onOpenSupport}
                    className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#7029E8]"
                  >
                    نموذج الدعم
                  </button>
                  .
                </p>
              </section>
            </>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#172554]/10 pt-8">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-xl kaptora-gradient kaptora-gradient-hover px-5 py-3 text-sm font-semibold text-white"
            >
              <ArrowLeft className={`h-4 w-4 ${isAr ? 'rotate-180' : ''}`} aria-hidden="true" />
              <span>{t.legal.returnHome}</span>
            </button>

            <p className="text-xs text-[#172554]/55">
              {t.legal.developerNote}: {DEVELOPER_INFO.fullName} ({DEVELOPER_INFO.brandHandle}) ·{' '}
              {t.developer.location}
            </p>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
