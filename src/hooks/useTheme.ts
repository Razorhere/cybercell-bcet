import { useCallback, useEffect, useState } from 'react';

export type ThemeScheme = 'dark' | 'light';

const STORAGE_KEY = 'cybercell-color-scheme';

function readMetaScheme(): ThemeScheme {
  if (typeof document === 'undefined') return 'dark';
  const content = document
    .querySelector('meta[name="color-scheme"]')
    ?.getAttribute('content');
  return content === 'light' ? 'light' : 'dark';
}

export function useTheme() {
  const [scheme, setScheme] = useState<ThemeScheme>(() => readMetaScheme());

  const applyScheme = useCallback((next: ThemeScheme) => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.setAttribute('content', next);
    }
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setScheme(next);
    window.dispatchEvent(new CustomEvent('cybercell-theme-change', { detail: next }));
  }, []);

  const toggleScheme = useCallback(() => {
    applyScheme(scheme === 'dark' ? 'light' : 'dark');
  }, [applyScheme, scheme]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const next: ThemeScheme = event.newValue === 'light' ? 'light' : 'dark';
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.setAttribute('content', next);
      setScheme(next);
      window.dispatchEvent(new CustomEvent('cybercell-theme-change', { detail: next }));
    };

    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return { scheme, toggleScheme };
}
