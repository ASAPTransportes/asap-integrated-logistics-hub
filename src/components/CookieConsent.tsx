import { t } from "@/lib/i18n";
import { useEffect, useRef, useState } from "react";
import * as Switch from "@radix-ui/react-switch";
import { Cookie, Settings2, ShieldCheck, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { needsAnswer, onConsentChange, readChoice, saveChoices } from "@/lib/consent";

const SETTINGS_EVENT = "asap-open-cookie-settings";

export function openCookieSettings() {
  window.dispatchEvent(new Event(SETTINGS_EVENT));
}

const CookieConsent = () => {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"notice" | "settings">("notice");
  const [analyticsGranted, setAnalyticsGranted] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const globalPrivacyControl = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

  const showSettings = () => {
    setAnalyticsGranted(readChoice("analytics") === "granted");
    setView("settings");
    setOpen(true);
  };

  useEffect(() => {
    let active = true;
    void needsAnswer(["analytics"]).then((needed) => {
      if (active && needed) {
        setView("notice");
        setOpen(true);
      }
    });
    const unsubscribe = onConsentChange(() => setAnalyticsGranted(readChoice("analytics") === "granted"));
    window.addEventListener(SETTINGS_EVENT, showSettings);
    return () => {
      active = false;
      unsubscribe();
      window.removeEventListener(SETTINGS_EVENT, showSettings);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => panelRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open, view]);

  if (!open) return null;

  const save = (granted: boolean) => {
    saveChoices({ analytics: granted ? "granted" : "denied" });
    setOpen(false);
  };

  return (
    <aside
      ref={panelRef}
      tabIndex={-1}
      role="region"
      aria-label={t("Preferências de privacidade")}
      className="fixed bottom-4 left-4 right-4 z-50 max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-lg border border-border bg-card text-card-foreground shadow-xl outline-none md:bottom-6 md:left-6 md:right-auto md:w-[30rem]"
    >
      <div className="p-5 md:p-6">
        <div className="mb-4 flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary text-accent">
            {view === "notice" ? <Cookie className="h-4 w-4" /> : <Settings2 className="h-4 w-4" />}
          </span>
          <h2 className="text-base text-primary">{t(view === "notice" ? "Sua privacidade" : "Configurações de cookies")}</h2>
          <Button type="button" variant="ghost" size="icon" className="ml-auto h-9 w-9" onClick={() => setOpen(false)} aria-label={t("Fechar sem alterar a escolha")}>
            <X />
          </Button>
        </div>

        {view === "notice" ? (
          <>
            <p className="text-sm leading-relaxed text-muted-foreground">{t("Contamos visitas sem identificar você. Se aceitar, também medimos cliques para entender e melhorar a navegação.")}</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Button type="button" onClick={() => save(true)}>{t("Aceitar")}</Button>
              <Button type="button" onClick={() => save(false)}>{t("Recusar")}</Button>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <Button type="button" variant="ghost" size="sm" className="px-0" onClick={showSettings}>{t("Configurações de cookies")}</Button>
              <Button variant="link" size="sm" className="h-9 px-0" asChild>
                <Link to="/politica-de-privacidade">{t("Política de privacidade")}</Link>
              </Button>
            </div>
          </>
        ) : (
          <>
            <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{t("Escolha se podemos medir como o site é usado. Os recursos necessários continuam ativos.")}</p>
            <div className="space-y-3">
              <div className="rounded-md border border-border p-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="text-sm">{t("Necessários")}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("Mantêm o site funcionando e guardam sua escolha. Sempre ativos.")}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-start justify-between gap-4 rounded-md border border-border p-4">
                <div>
                  <h3 className="text-sm">{t("Análise, fornecida pela Lovable e pelo Google Analytics")}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{t("Mede visitas e cliques para melhorar o site.")}</p>
                </div>
                <Switch.Root
                  checked={!globalPrivacyControl && analyticsGranted}
                  onCheckedChange={setAnalyticsGranted}
                  disabled={globalPrivacyControl}
                  aria-label={t("Permitir análise fornecida pela Lovable e pelo Google Analytics")}
                  className="relative h-6 w-11 shrink-0 rounded-full border border-input bg-input outline-none transition-colors data-[state=checked]:border-primary data-[state=checked]:bg-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Switch.Thumb className="block h-5 w-5 translate-x-0.5 rounded-full bg-background shadow-sm transition-transform data-[state=checked]:translate-x-[22px]" />
                </Switch.Root>
              </div>
            </div>
            {globalPrivacyControl && <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{t("O sinal de privacidade do seu navegador está ativo e se sobrepõe às escolhas salvas.")}</p>}
            <Button type="button" className="mt-5 w-full" onClick={() => save(analyticsGranted)}>{t("Salvar escolhas")}</Button>
            <Button variant="link" size="sm" className="mx-auto mt-2 flex" asChild>
              <Link to="/politica-de-privacidade">{t("Ler a política de privacidade")}</Link>
            </Button>
          </>
        )}
      </div>
    </aside>
  );
};

export default CookieConsent;
