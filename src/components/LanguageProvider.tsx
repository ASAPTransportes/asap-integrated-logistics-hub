import { createContext, useContext, useLayoutEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { getLanguage, LANGUAGE_STORAGE_KEY, readSavedLanguage, setLanguage, subscribeLanguage, type SiteLanguage } from "@/lib/i18n";

const LanguageContext = createContext<SiteLanguage>("pt-BR");
export function useLanguage() { return useContext(LanguageContext); }
export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const language = useSyncExternalStore(subscribeLanguage, getLanguage, () => "pt-BR" as const);
  useLayoutEffect(() => {
    setLanguage(readSavedLanguage());
    setReady(true);
    const onStorage = (event: StorageEvent) => { if (event.key === LANGUAGE_STORAGE_KEY) setLanguage(readSavedLanguage()); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  // Rendering after restoring the preference avoids a flash in the other language.
  return ready ? <LanguageContext.Provider value={language}>{children}</LanguageContext.Provider> : null;
}
