import english from "./translations.en.json";

export type SiteLanguage = "pt-BR" | "en-US";
export const LANGUAGE_STORAGE_KEY = "asap-language";
const dictionary: Record<string, string> = english;
let currentLanguage: SiteLanguage = "pt-BR";
const listeners = new Set<() => void>();

export function getLanguage(): SiteLanguage { return currentLanguage; }
export function readSavedLanguage(): SiteLanguage {
  try { return localStorage.getItem(LANGUAGE_STORAGE_KEY) === "en-US" ? "en-US" : "pt-BR"; }
  catch { return "pt-BR"; }
}
export function setLanguage(language: SiteLanguage) {
  if (language !== "pt-BR" && language !== "en-US") return;
  currentLanguage = language;
  try { localStorage.setItem(LANGUAGE_STORAGE_KEY, language); } catch { /* The choice still works without storage. */ }
  if (typeof document !== "undefined") document.documentElement.lang = language;
  listeners.forEach(listener => listener());
}
export function subscribeLanguage(listener: () => void) { listeners.add(listener); return () => { listeners.delete(listener); }; }

/** Translate display text only: never mutate source data, routes, form values, or blog content. */
export function t<T>(value: T): T {
  if (currentLanguage !== "en-US" || typeof value !== "string") return value;
  const key = value.trim().replace(/\s+/g, " ");
  const translated = dictionary[key];
  if (!translated) return value;
  return `${value.match(/^\s*/)?.[0] ?? ""}${translated}${value.match(/\s*$/)?.[0] ?? ""}` as T;
}
export function submissionLocale() { return getLanguage() === "en-US" ? "en" : "pt"; }
