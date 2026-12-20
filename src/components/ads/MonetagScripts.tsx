import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPublishedTools } from '../../data/tools';
import { COUNTRIES } from '../../data/countries';
import { TOOL_CATEGORIES } from '../../data/categories';

interface MonetagZoneConfig {
  zone: string;
  src: string;
}

const MONETAG_ZONES: readonly MonetagZoneConfig[] = [
  {
    zone: '12493222',
    src: 'https://nap5k.com/tag.min.js',
  },
  {
    zone: '12493224',
    src: 'https://n6wxm.com/vignette.min.js',
  },
];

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
const initializedZones = new Set<string>();

declare global {
  interface Window {
    __rajstudyboxMonetagInitialized?: Record<string, boolean>;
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

function loadMonetagZoneOnce({ zone, src }: MonetagZoneConfig): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  try {
    const registry = (window.__rajstudyboxMonetagInitialized ??= {});
    if (initializedZones.has(zone) || registry[zone]) {
      return;
    }

    if (
      document.querySelector(`script[data-zone="${zone}"]`) ||
      document.querySelector(`script[src="${src}"]`)
    ) {
      initializedZones.add(zone);
      registry[zone] = true;
      return;
    }

    const target = [document.documentElement, document.body].filter(Boolean).pop();
    if (!target) {
      return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.dataset.zone = zone;
    script.src = src;
    script.onerror = () => {
      // Fail silently if blocked by ad blockers or network policies so study tools keep working normally
    };

    initializedZones.add(zone);
    registry[zone] = true;
    target.appendChild(script);
  } catch {
    // Keep the site resilient even if script injection is blocked in restricted environments
  }
}

export function MonetagScripts() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!isEligiblePublicPage(pathname)) {
      return;
    }

    const allInitialized = MONETAG_ZONES.every(
      (item) =>
        initializedZones.has(item.zone) ||
        Boolean(window.__rajstudyboxMonetagInitialized?.[item.zone])
    );

    if (allInitialized) {
      return;
    }

    const init = () => {
      MONETAG_ZONES.forEach(loadMonetagZoneOnce);
    };

    // Defer slightly after initial render so page load and interactive tools are never blocked
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(init, { timeout: 1500 });
      return () => {
        win.cancelIdleCallback?.(idleId);
      };
    }

    const timerId = window.setTimeout(init, 300);
    return () => {
      window.clearTimeout(timerId);
    };
  }, [pathname]);

  return null;
}
