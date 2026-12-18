import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { CountrySlug } from '../data/countries';

interface CountryPreference {
  country: CountrySlug | 'all';
  remember: boolean;
}

const DEFAULT_PREFERENCE: CountryPreference = {
  country: 'all',
  remember: false,
};

export function usePreferredCountry() {
  const [preference, setPreference, clearPreference] =
    useLocalStorage<CountryPreference>('rsb_preferred_country', DEFAULT_PREFERENCE);

  const selectCountry = useCallback(
    (country: CountrySlug | 'all', remember?: boolean) => {
      setPreference((prev) => ({
        country,
        remember: remember !== undefined ? remember : prev.remember,
      }));
    },
    [setPreference]
  );

  const setRemember = useCallback(
    (remember: boolean) => {
      setPreference((prev) => ({
        country: remember ? prev.country : 'all',
        remember,
      }));
    },
    [setPreference]
  );

  return {
    preferredCountry: preference.remember ? preference.country : 'all',
    selectedCountryRaw: preference.country,
    rememberCountry: preference.remember,
    selectCountry,
    setRemember,
    clearPreference,
  };
}
