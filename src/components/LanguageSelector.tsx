import { Globe2 } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { setLanguage, t, type SiteLanguage } from "@/lib/i18n";

export default function LanguageSelector({ compact = false }: { compact?: boolean }) {
  const language = useLanguage();
  return <div className={`flex min-w-0 items-center gap-2 ${compact ? "" : "border-b border-border pb-4"}`}>
    <Globe2 className="h-4 w-4 shrink-0" aria-hidden="true" />
    <label className="sr-only" htmlFor={compact ? "language-desktop" : "language-mobile"}>{t("Idioma do site")}</label>
    <select id={compact ? "language-desktop" : "language-mobile"} value={language} onChange={event => setLanguage(event.target.value as SiteLanguage)} className={`min-w-0 rounded-md border border-input bg-background px-2 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${compact ? "h-6 text-[11px]" : "h-11 flex-1 text-sm"}`}>
      <option value="pt-BR">Português (BR)</option>
      <option value="en-US">Inglês (EUA)</option>
    </select>
  </div>;
}
