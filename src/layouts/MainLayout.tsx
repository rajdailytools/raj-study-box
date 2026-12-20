import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { MonetagScripts } from '../components/ads/MonetagScripts';
import { HilltopAdsScript } from '../components/ads/HilltopAdsScript';
import { SavedToolsProvider } from '../hooks/useSavedTools';

export function MainLayout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <SavedToolsProvider>
      <div className="min-h-screen flex flex-col rsb-bg-surface text-[#1E1B4B] dark:text-[#EEF2FF] transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#4F46E5] focus:text-white focus:font-semibold"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1 pb-24 lg:pb-0">
          {children}
        </main>
        <Footer />
        <MobileBottomNav />
        <MonetagScripts />
        <HilltopAdsScript />
      </div>
    </SavedToolsProvider>
  );
}
