import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPublishedTools } from '../../data/tools';
import { COUNTRIES } from '../../data/countries';
import { TOOL_CATEGORIES } from '../../data/categories';

const HILLTOPADS_SCRIPT_SRC =
  '//puzzled-society.com/bsXSV.s/d/Gxl/0EY/WKcx/_eemr9Ou/Z/Uclkk/PITTcm3pMOzJAc2wN/jfUytpN/z/cYzcM/DHYL2NOGQZ';

const ELIGIBLE_PATHS = new Set<string>([
  '/',
  '/tools',
  '/categories',
  '/countries',
  '/about',
  ...getPublishedTools().map((tool) => `/tools/${tool.slug}`),
  ...COUNTRIES.map((country) => `/country/${country.slug}`),
  ...TOOL_CATEGORIES.map((category) => `/category/${category.slug}`),
]);

// Module-level guard to prevent duplicate initialization across re-renders or remounts
let hilltopAdsInitialized = false;

interface HilltopScriptElement extends HTMLScriptElement {
  settings?: Record<string, unknown>;
}

declare global {
  interface Window {
    __rajstudyboxHilltopAdsInitialized?: boolean;
  }
}

function normalizePathname(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith('/')) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

function isEligiblePublicPage(pathname: string): boolean {
  return ELIGIBLE_PATHS.has(normalizePathname(pathname));
}

function loadHilltopAdsOnce(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  try {
    if (hilltopAdsInitialized || window.__rajstudyboxHilltopAdsInitialized) {
      return;
    }

    if (
      document.querySelector('script[data-hilltopads="true"]') ||
      document.querySelector(`script[src="${HILLTOPADS_SCRIPT_SRC}"]`) ||
      document.querySelector('script[src*="puzzled-society.com/bsXSV.s"]')
    ) {
      hilltopAdsInitialized = true;
      window.__rajstudyboxHilltopAdsInitialized = true;
      return;
    }

    const d = document;
    const s = d.createElement('script') as HilltopScriptElement;
    const l = d.currentScript || d.scripts[d.scripts.length - 1];

    s.settings = {};
    s.src = HILLTOPADS_SCRIPT_SRC;
    s.async = true;
    s.referrerPolicy = 'no-referrer-when-downgrade';
    s.dataset.hilltopads = 'true';
    s.onerror = () => {
      // Fail silently if blocked by ad blockers or network policies so study tools keep working normally
    };

    hilltopAdsInitialized = true;
    window.__rajstudyboxHilltopAdsInitialized = true;

    if (l && l.parentNode) {
      l.parentNode.insertBefore(s, l);
    } else {
      const fallbackTarget = d.body || d.documentElement;
      fallbackTarget?.appendChild(s);
    }
  } catch {
    // Keep the website functioning normally even if script injection is restricted
  }
}

export function HilltopAdsScript() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!isEligiblePublicPage(pathname)) {
      return;
    }

    if (hilltopAdsInitialized || window.__rajstudyboxHilltopAdsInitialized) {
      return;
    }

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(loadHilltopAdsOnce, { timeout: 1500 });
      return () => {
        win.cancelIdleCallback?.(idleId);
      };
    }

    const timerId = window.setTimeout(loadHilltopAdsOnce, 300);
    return () => {
      window.clearTimeout(timerId);
    };
  }, [pathname]);

  return null;
}
