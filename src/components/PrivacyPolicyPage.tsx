import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  FileText,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { DEVELOPER_INFO, KAPTORA_ASSETS, SUPPORT_EMAIL } from '../data/kaptoraData';
import { useLanguage } from '../i18n/LanguageContext';

interface PrivacyPolicyPageProps {
  onBack: () => void;
  onOpenTerms: () => void;
  onOpenSupport: () => void;
}

export function PrivacyPolicyPage({
  onBack,
  onOpenTerms,
  onOpenSupport,
}: PrivacyPolicyPageProps) {
  const { isAr, t } = useLanguage();

  return (
    <div className="min-h-screen studio-soft-mesh">
      {/* Studio Dark Header Band */}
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
                {t.legal.privacyPageTitle}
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

      {/* Main Policy Document */}
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16"
      >
        <div className="soft-card rounded-[32px] p-7 sm:p-12 space-y-8 text-[15px] leading-relaxed text-[#172554]/80 sm:text-base">
          {/* Quick summary highlight & links */}
          <div className="flex flex-col gap-4 rounded-2xl bg-[#F7F9FF] p-5 border border-[#172554]/6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 text-[#2563EB] shrink-0" aria-hidden="true" />
              <p className="text-sm font-medium text-[#172554]">
                {isAr
                  ? 'تبقى تسجيلاتك ولقطاتك على جهازك. وقد يعالج Google AdMob بعض بيانات الجهاز والتفاعل لعرض الإعلانات وقياسها.'
                  : 'Your recordings and screenshots stay on your device. Google AdMob may process certain device and interaction data to serve and measure ads.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenTerms}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-[#172554] border border-[#172554]/12 transition-colors hover:border-[#2563EB]/40 hover:text-[#2563EB] whitespace-nowrap"
              >
                <FileText className="h-3.5 w-3.5 text-[#7029E8]" aria-hidden="true" />
                <span>{t.footer.terms}</span>
              </button>
              <a
                href={`${import.meta.env.BASE_URL}assets/aistudio/PRIVACY_POLICY_9a5e1093.html`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-[#172554] border border-[#172554]/12 transition-colors hover:border-[#2563EB]/40 hover:text-[#2563EB] whitespace-nowrap"
              >
                <span>{t.legal.standaloneHtml}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <section className="space-y-2" dir="ltr">
            <h2 className="text-xl font-bold tracking-tight text-[#172554]">1. Overview</h2>
            <p>
              Kaptora is a privacy-first Android screen recorder. All screen recordings,
              screenshots, bookmarks, and preferences are stored strictly on your device. We do not
              operate servers that receive, store, or process your recordings.
            </p>
          </section>

          <section className="space-y-2" dir="ltr">
            <h2 className="text-xl font-bold tracking-tight text-[#172554]">
              2. Data Collection &amp; Sharing
            </h2>
            <p>
              Kaptora does not operate user accounts or servers that receive your recordings,
              screenshots, microphone audio, camera footage, or imported media. These files and
              your local library information are stored on your device. However, Kaptora displays
              advertisements using the Google Mobile Ads (AdMob) SDK. Google may collect and share
              certain information from the app and device as described in Section 3 below.
            </p>
          </section>

          <section className="space-y-2" dir="ltr">
            <h2 className="text-xl font-bold tracking-tight text-[#172554]">
              3. Advertising, Google Mobile Ads &amp; Data Sharing
            </h2>
            <p>
              Kaptora uses Google Mobile Ads (AdMob) to display banner advertisements. When ads
              are requested or displayed, the Google Mobile Ads SDK may automatically collect and
              share information such as your device IP address (which may be used to estimate
              approximate/general location), app interactions (including app launches, taps, and
              ad views), diagnostic and performance information, and device or advertising
              identifiers (such as the Android Advertising ID and App Set ID).
            </p>
            <p>
              Google and its advertising partners may use this information for advertising,
              ad delivery and measurement, analytics, fraud prevention, and security. Google
              states that data collected by the Mobile Ads SDK is encrypted in transit using TLS.
              The availability of personalized ads and the data used may depend on your region,
              device settings, consent choices, and the SDK configuration used in the released app.
            </p>
            <p>
              You can reset or delete your Android Advertising ID, or adjust advertising privacy
              controls, in your Android device settings where those controls are available.
              For details, review{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer"
                className="font-semibold text-[#2563EB] underline underline-offset-4">
                Google&apos;s Privacy Policy
              </a>{' '}and{' '}
              <a href="https://developers.google.com/admob/android/privacy/play-data-disclosure"
                target="_blank" rel="noopener noreferrer"
                className="font-semibold text-[#2563EB] underline underline-offset-4">
                Google&apos;s Mobile Ads data disclosure
              </a>.
            </p>
            <p>
              Kaptora does not sell your recordings or locally stored media. If you use Android&apos;s
              share or export feature, the selected file is sent to the app or destination you choose.
              Where required, the app will request and respect advertising consent choices before
              requesting ads.
            </p>
          </section>

          <section className="space-y-3" dir="ltr">
            <h2 className="text-xl font-bold tracking-tight text-[#172554]">
              4. Permissions Explained
            </h2>
            <ul className="list-disc space-y-3 pl-5">
              <li>
                <strong className="text-[#172554]">
                  Screen Recording (
                  <code className="rounded bg-[#F7F9FF] px-1.5 py-0.5 font-mono text-xs text-[#172554]">
                    MediaProjection
                  </code>{' '}
                  &amp;{' '}
                  <code className="rounded bg-[#F7F9FF] px-1.5 py-0.5 font-mono text-xs text-[#172554]">
                    FOREGROUND_SERVICE_MEDIA_PROJECTION
                  </code>
                  ):
                </strong>{' '}
                Used only after you tap Start and approve Android&apos;s system dialog to capture
                your screen and optional internal audio.
              </li>
              <li>
                <strong className="text-[#172554]">
                  Microphone (
                  <code className="rounded bg-[#F7F9FF] px-1.5 py-0.5 font-mono text-xs text-[#172554]">
                    RECORD_AUDIO
                  </code>{' '}
                  &amp;{' '}
                  <code className="rounded bg-[#F7F9FF] px-1.5 py-0.5 font-mono text-xs text-[#172554]">
                    FOREGROUND_SERVICE_MICROPHONE
                  </code>
                  ):
                </strong>{' '}
                Optional. Requested only when you choose Microphone or Internal + Mic commentary.
              </li>
              <li>
                <strong className="text-[#172554]">
                  Notifications (
                  <code className="rounded bg-[#F7F9FF] px-1.5 py-0.5 font-mono text-xs text-[#172554]">
                    POST_NOTIFICATIONS
                  </code>
                  ):
                </strong>{' '}
                Optional. Displays the live recording timer and quick Pause, Snap, and Stop
                controls.
              </li>
              <li>
                <strong className="text-[#172554]">
                  Display Over Other Apps (
                  <code className="rounded bg-[#F7F9FF] px-1.5 py-0.5 font-mono text-xs text-[#172554]">
                    SYSTEM_ALERT_WINDOW
                  </code>
                  ):
                </strong>{' '}
                Optional. Enabled only if you turn on the draggable floating bubble and screen
                brush tools.
              </li>
              <li>
                <strong className="text-[#172554]">Camera (CAMERA):</strong>{' '}
                Optional. Used only when you enable the Facecam feature. Camera footage is saved
                as part of your recording and is not uploaded to Kaptora servers.
              </li>
              <li>
                <strong className="text-[#172554]">Internet (INTERNET):</strong>{' '}
                Used to load banner advertisements through Google Mobile Ads and communicate with
                Google&apos;s advertising services.
              </li>
              <li>
                <strong className="text-[#172554]">Zero Broad Storage Permissions:</strong>{' '}
                Recordings save via Android MediaStore to{' '}
                <code className="rounded bg-[#F7F9FF] px-1.5 py-0.5 font-mono text-xs text-[#172554]">
                  Movies/Kaptora
                </code>
                , screenshots save to{' '}
                <code className="rounded bg-[#F7F9FF] px-1.5 py-0.5 font-mono text-xs text-[#172554]">
                  Pictures/Kaptora
                </code>
                , and importing clips uses the Android Photo Picker.
              </li>
            </ul>
          </section>

          <section className="space-y-2" dir="ltr">
            <h2 className="text-xl font-bold tracking-tight text-[#172554]">
              5. Data Retention &amp; Deletion
            </h2>
            <p>
              You maintain full control over your files. You can delete individual recordings in
              the Library, clear cached thumbnails in Settings, or uninstall Kaptora to remove all
              app-private data.
            </p>
          </section>

          <section className="space-y-2" dir="ltr">
            <h2 className="text-xl font-bold tracking-tight text-[#172554]">
              6. Children&apos;s Privacy
            </h2>
            <p>
              Kaptora is not designed specifically for children. If you are a parent or guardian
              and believe a child has provided personal information through an advertising feature,
              please contact us. Advertising treatment and consent settings must be configured
              according to the app&apos;s declared target audience and applicable laws.
            </p>
          </section>

          <section className="space-y-2" dir="ltr">
            <h2 className="text-xl font-bold tracking-tight text-[#172554]">7. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, email us at{' '}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-semibold text-[#2563EB] underline underline-offset-4 hover:text-[#7029E8]"
              >
                {SUPPORT_EMAIL}
              </a>{' '}
              or reach out through{' '}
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

          <hr className="border-[#172554]/10" />

          {/* Official Arabic RTL Section */}
          <section dir="rtl" lang="ar" className="space-y-3 text-right">
            <h2 className="text-2xl font-bold text-[#172554]">
              سياسة الخصوصية — كابتورا (Kaptora)
            </h2>
            <p className="text-sm font-semibold text-[#7029E8]">
              تاريخ السريان: 25 ديسمبر 2026 · للتواصل:{' '}
              <span dir="ltr" className="font-mono">
                {SUPPORT_EMAIL}
              </span>
            </p>
            <p>
              يعمل تطبيق <strong>Kaptora</strong> بالكامل محلياً على جهازك. جميع تسجيلات الشاشة
              واللقطات والإشارات المرجعية تُحفظ داخل جهازك فقط (في{' '}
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
              </code>
              ).
            </p>
            <p>
              يعرض التطبيق إعلانات بانر باستخدام Google AdMob. قد تجمع Google وتشارك عنوان IP
              الخاص بالجهاز، والذي يمكن استخدامه لتقدير الموقع العام، وتفاعلات الاستخدام مثل فتح
              التطبيق والنقرات ومشاهدات الإعلانات، وبيانات التشخيص والأداء، ومعرّفات الجهاز والإعلانات
              مثل Android Advertising ID وApp Set ID. تُستخدم هذه البيانات لتقديم الإعلانات وقياسها
              والتحليلات ومنع الاحتيال وحماية الخدمات. وتوضح Google أن البيانات التي يجمعها SDK
              تُشفّر أثناء النقل باستخدام TLS. يمكنك مراجعة
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer"
                className="font-semibold text-[#2563EB] underline underline-offset-4">سياسة خصوصية Google</a>
              و
              <a href="https://developers.google.com/admob/android/privacy/play-data-disclosure"
                target="_blank" rel="noopener noreferrer"
                className="font-semibold text-[#2563EB] underline underline-offset-4">إفصاح Google Mobile Ads عن البيانات</a>.
              لا يرفع Kaptora تسجيلات الشاشة أو الصور أو ملفات الصوت والفيديو إلى خوادمه؛ وتبقى هذه
              الملفات محلياً على جهازك ما لم تختر مشاركتها أو تصديرها إلى تطبيق آخر.
            </p>
            <p>
              تُستخدم صلاحيات تسجيل الشاشة والميكروفون والكاميرا والإشعارات والظهور فوق التطبيقات
              وفق الميزة التي تختار تشغيلها. ويُستخدم اتصال الإنترنت لتحميل إعلانات AdMob. يمكنك
              التحكم في معرّف الإعلانات من إعدادات الخصوصية في Android، كما قد تختلف الإعلانات
              المخصصة وخيارات الموافقة حسب بلدك وإعدادات جهازك.
            </p>
          </section>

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
