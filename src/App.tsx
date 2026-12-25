/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './i18n/LanguageContext';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { KineticMarquee } from './components/KineticMarquee';
import { FeaturesSection } from './components/FeaturesSection';
import { AppTourSection } from './components/AppTourSection';
import { ScreenshotGallery } from './components/ScreenshotGallery';
import { WhyKaptoraSection } from './components/WhyKaptoraSection';
import { PrivacySection } from './components/PrivacySection';
import { FaqSection } from './components/FaqSection';
import { DeveloperSection } from './components/DeveloperSection';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { TermsOfServicePage } from './components/TermsOfServicePage';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { InfoModals, type ActiveModal } from './components/InfoModals';

type AppPage = 'home' | 'privacy' | 'terms';

function readPageFromHash(): AppPage {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.toLowerCase();
  if (hash === '#/privacy' || hash === '#privacy-policy') return 'privacy';
  if (hash === '#/terms' || hash === '#terms-of-service') return 'terms';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(readPageFromHash);
  const [activeModal, setActiveModal] = useState<ActiveModal>('none');
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  useEffect(() => {
    const syncFromHash = () => {
      setCurrentPage(readPageFromHash());
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openPrivacyPage = () => {
    setLightboxId(null);
    setActiveModal('none');
    if (window.location.hash !== '#/privacy') {
      window.location.hash = '#/privacy';
    }
    setCurrentPage('privacy');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openTermsPage = () => {
    setLightboxId(null);
    setActiveModal('none');
    if (window.location.hash !== '#/terms') {
      window.location.hash = '#/terms';
    }
    setCurrentPage('terms');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateHome = (targetHash?: string) => {
    const isSwitchingPage = currentPage !== 'home';
    setCurrentPage('home');
    const lowerHash = window.location.hash.toLowerCase();
    if (
      lowerHash === '#/privacy' ||
      lowerHash === '#privacy-policy' ||
      lowerHash === '#/terms' ||
      lowerHash === '#terms-of-service'
    ) {
      window.history.replaceState(null, '', targetHash || '#top');
    }

    if (isSwitchingPage) {
      requestAnimationFrame(() => {
        if (!targetHash || targetHash === '#top') {
          window.scrollTo({ top: 0, behavior: 'auto' });
        } else {
          const el = document.querySelector(targetHash);
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else if (targetHash) {
      if (targetHash === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.querySelector(targetHash);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const anyModalOpen = Boolean(lightboxId) || activeModal !== 'none';

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <SmoothScrollProvider paused={anyModalOpen}>
          <div className="min-h-screen bg-[#F7F9FF] text-[#172554]">
            <Navbar
              onOpenDownload={() => setActiveModal('download')}
              onNavigateHome={navigateHome}
            />

            {currentPage === 'privacy' ? (
              <main>
                <PrivacyPolicyPage
                  onBack={() => navigateHome('#top')}
                  onOpenTerms={openTermsPage}
                  onOpenSupport={() => setActiveModal('support')}
                />
              </main>
            ) : currentPage === 'terms' ? (
              <main>
                <TermsOfServicePage
                  onBack={() => navigateHome('#top')}
                  onOpenPrivacy={openPrivacyPage}
                  onOpenSupport={() => setActiveModal('support')}
                />
              </main>
            ) : (
              <>
                <main>
                  <HeroSection
                    onOpenDownload={() => setActiveModal('download')}
                    onInspectScreen={(id) => setLightboxId(id)}
                  />

                  <KineticMarquee />

                  <FeaturesSection onInspectScreen={(id) => setLightboxId(id)} />

                  <AppTourSection onInspectScreen={(id) => setLightboxId(id)} />

                  <ScreenshotGallery onSelectScreenshot={(id) => setLightboxId(id)} />

                  <WhyKaptoraSection />

                  <PrivacySection
                    onOpenPrivacy={openPrivacyPage}
                    onOpenTerms={openTermsPage}
                    onInspectScreen={(id) => setLightboxId(id)}
                  />

                  <FaqSection onOpenSupport={() => setActiveModal('support')} />

                  <DeveloperSection
                    onOpenDownload={() => setActiveModal('download')}
                    onOpenSupport={() => setActiveModal('support')}
                  />
                </main>

                <Footer
                  onOpenDownload={() => setActiveModal('download')}
                  onOpenPrivacy={openPrivacyPage}
                  onOpenTerms={openTermsPage}
                  onOpenSupport={() => setActiveModal('support')}
                />
              </>
            )}

            <LightboxModal
              activeScreenshotId={lightboxId}
              onClose={() => setLightboxId(null)}
              onChange={(id) => setLightboxId(id)}
            />

            <InfoModals
              activeModal={activeModal}
              onClose={() => setActiveModal('none')}
              onSwitchModal={(modal) => setActiveModal(modal)}
            />
          </div>
        </SmoothScrollProvider>
      </MotionConfig>
    </LanguageProvider>
  );
}
