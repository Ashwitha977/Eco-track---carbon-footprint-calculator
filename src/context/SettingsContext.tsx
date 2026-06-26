import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { storage } from '../utils/storage';

interface SettingsContextValue {
  darkMode: boolean;
  currency: string;
  toggleDarkMode: () => void;
  setCurrency: (c: string) => void;
}

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState(() => storage.getSettings());

  useEffect(() => {
    storage.setSettings(settings);
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  const toggleDarkMode = () => setSettings((s) => ({ ...s, darkMode: !s.darkMode }));
  const setCurrency = (currency: string) => setSettings((s) => ({ ...s, currency }));

  return (
    <SettingsContext.Provider value={{ darkMode: settings.darkMode, currency: settings.currency, toggleDarkMode, setCurrency }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}
