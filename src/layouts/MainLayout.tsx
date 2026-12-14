import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { MonetagScripts } from '../components/ads/MonetagScripts';
import { HilltopAdsScript } from '../components/ads/HilltopAdsScript';

export function MainLayout({ children }: { children: React.ReactNode }) {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, search]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F0FDFA] text-[#102A27] dark:bg-[#071C1A] dark:text-[#ECFDF5]">
      <MonetagScripts />
      <HilltopAdsScript />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
