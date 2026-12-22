import { t } from "@/lib/i18n";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { CheckCircle2, Loader2, MessageCircle, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { quoteOpenEvent } from "@/lib/quote-form";

import { operationFields, quoteRequestSchema, requestWhatsAppUrl, submitQuoteRequest, type QuoteRequest } from "@/lib/quote-request";

export default function QuoteDialog() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"form" | "choice" | "thanks">("form");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof QuoteRequest, string>>>({});
  const [contact, setContact] = useState<QuoteRequest>();
  const [service, setService] = useState<string>();
  const submissionId = useRef(crypto.randomUUID());
  const [operationStep, setOperationStep] = useState(false);
  const trigger = useRef<HTMLElement | null>(null);
  const location = useLocation();

  const resetAndOpen = useCallback((service?: string, focus?: HTMLElement) => {
    trigger.current = focus ?? null;
    submissionId.current = crypto.randomUUID();
    setService(service); setOperationStep(false); setContact(undefined);
    setError(""); setFieldErrors({}); setStep("form"); setOpen(true);
  }, []);

  useEffect(() => {
    const show = (event: Event) => {
      const detail = (event as CustomEvent<{ service?: string }>).detail;
      resetAndOpen(detail?.service, document.activeElement instanceof HTMLElement ? document.activeElement : undefined);
    };
    window.addEventListener(quoteOpenEvent, show);
    return () => window.removeEventListener(quoteOpenEvent, show);
  }, [resetAndOpen]);

  useEffect(() => {
    if (location.hash === "#orcamento") resetAndOpen();
    else setOpen(false);
  }, [location.pathname, location.hash, resetAndOpen]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    const parsed = quoteRequestSchema.safeParse(Object.fromEntries(fields));
    if (!parsed.success) {
      const errors: Partial<Record<keyof QuoteRequest, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && field in parsed.error.flatten().fieldErrors) errors[field as keyof QuoteRequest] ??= issue.message;
      }
      setFieldErrors(errors); setError("");
      if (["nome", "empresa", "email", "telefone"].some(key => key in errors)) setOperationStep(false);
      const firstField = Object.keys(errors)[0];
      if (firstField) event.currentTarget.querySelector<HTMLInputElement>(`[name="${firstField}"]`)?.focus();
      return;
    }
    setBusy(true); setError(""); setFieldErrors({});
    try {
      await submitQuoteRequest(parsed.data, String(fields.get("email_address_check") ?? ""), submissionId.current, service);
      setContact(parsed.data); setStep("choice");
    } catch (cause) {
      setError(cause instanceof Error && cause.name !== "TimeoutError" && cause.name !== "TypeError" ? cause.message : t("Não foi possível confirmar o envio. Verifique sua conexão e tente novamente."));
    } finally { setBusy(false); }
  }

  function validationProps(field: keyof QuoteRequest) {
    return {
      "aria-invalid": Boolean(fieldErrors[field]),
      "aria-describedby": fieldErrors[field] ? `quote-${field}-error` : undefined,
      onChange: () => { setFieldErrors(previous => ({ ...previous, [field]: undefined })); setError(""); },
    };
  }
  function fieldError(field: keyof QuoteRequest) {
    return fieldErrors[field] && <p id={`quote-${field}-error`} role="alert" className="mt-2 text-sm text-destructive">{t(fieldErrors[field])}</p>;
  }

  return <Dialog.Root open={open} onOpenChange={value => { if (!busy) setOpen(value); }}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-photo-ink/60 backdrop-blur-sm" />
      <Dialog.Content onCloseAutoFocus={event => { if (trigger.current?.isConnected) { event.preventDefault(); trigger.current.focus(); } }} className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-border bg-background p-6 text-foreground shadow-xl sm:p-8">
        <Dialog.Title className="pr-8 text-2xl font-bold">{t(step === "form" ? "Fale com a ASAP Transportes" : step === "choice" ? "Solicitação enviada" : "Obrigado!")}</Dialog.Title>
        <Dialog.Description className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {t(step === "form" ? (service ?? "Dúvidas e orçamentos") : step === "choice" ? "Ir para WhatsApp ou aguardar contato?" : "Em breve falaremos com você!")}
        </Dialog.Description>
        <Dialog.Close asChild><Button variant="ghost" size="icon" disabled={busy} aria-label={t("Fechar formulário")} className="absolute right-3 top-3"><X /></Button></Dialog.Close>
        {step === "form" && <form onSubmit={submit} noValidate className="mt-6 space-y-4" aria-busy={busy}>
          <p className="text-sm font-semibold text-primary">{t(operationStep ? "Etapa 2 de 2 — Operação" : "Etapa 1 de 2 — Contato")}</p>
          <fieldset disabled={busy} className="space-y-4">
          <div hidden={operationStep} className="space-y-4">
            <div><label htmlFor="quote-nome" className="mb-2 block text-sm font-semibold">{t("Nome")}</label><Input id="quote-nome" name="nome" autoComplete="name" required minLength={2} maxLength={200} {...validationProps("nome")} />{fieldError("nome")}</div>
            <div><label htmlFor="quote-empresa" className="mb-2 block text-sm font-semibold">{t("Empresa")}</label><Input id="quote-empresa" name="empresa" autoComplete="organization" required minLength={2} maxLength={200} {...validationProps("empresa")} />{fieldError("empresa")}</div>
            <div><label htmlFor="quote-email" className="mb-2 block text-sm font-semibold">{t("E-mail")}</label><Input id="quote-email" name="email" type="email" autoComplete="email" required maxLength={254} {...validationProps("email")} />{fieldError("email")}</div>
            <div><label htmlFor="quote-telefone" className="mb-2 block text-sm font-semibold">{t("WhatsApp")}</label><div className="flex items-center gap-2"><span className="text-sm font-semibold">+55</span><Input id="quote-telefone" name="telefone" type="tel" autoComplete="tel-national" placeholder={t("DDD + número")} required maxLength={25} {...validationProps("telefone")} /></div>{fieldError("telefone")}</div>
          </div>
          <div hidden={!operationStep} className="space-y-4">
            <p className="text-sm text-muted-foreground">{t("Preencha os detalhes disponíveis. Para dúvidas ou serviços sem contêiner, deixe os campos não aplicáveis em branco.")}</p>
            {operationFields.map(([key, label, max]) => <div key={key}><label htmlFor={`quote-${key}`} className="mb-2 block text-sm font-semibold">{t(label)}</label><Input id={`quote-${key}`} name={key} maxLength={max} {...validationProps(key)} />{fieldError(key)}</div>)}
          </div>
            <input type="text" name="email_address_check" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          </fieldset>
          <p className="text-xs leading-relaxed text-muted-foreground">{t("Seus dados de contato serão enviados ao Brevo. A solicitação completa será salva no Lovable Cloud para atendimento da ASAP. ")}<Link to="/politica-de-privacidade" onClick={() => setOpen(false)} className="font-semibold text-primary underline underline-offset-4">{t("Política de Privacidade")}</Link></p>
          {error && <p role="alert" className="text-sm leading-relaxed text-destructive">{t(error)}</p>}
          {!operationStep && <Button type="button" className="w-full" onClick={event => {
            const form = event.currentTarget.closest("form")!;
            const values = Object.fromEntries(new FormData(form));
            const result = quoteRequestSchema.pick({ nome: true, empresa: true, email: true, telefone: true }).safeParse(values);
            if (!result.success) {
              const errors: Partial<Record<keyof QuoteRequest, string>> = {};
              result.error.issues.forEach(issue => { errors[issue.path[0] as keyof QuoteRequest] = issue.message; });
              setFieldErrors(errors); form.querySelector<HTMLInputElement>(`[name="${Object.keys(errors)[0]}"]`)?.focus();
            } else { setFieldErrors({}); setOperationStep(true); }
          }}>{t("Continuar")}</Button>}
          {operationStep && <Button type="button" variant="outline" disabled={busy} onClick={() => setOperationStep(false)}>{t("Voltar")}</Button>}
          <Button type="submit" hidden={!operationStep} disabled={busy} className={operationStep ? "w-full" : "hidden"}>{busy && <Loader2 className="animate-spin motion-reduce:animate-none" />}{t(busy ? "Enviando…" : "Enviar solicitação")}</Button>
        </form>}
        {step === "choice" && contact && <div className="mt-6 flex flex-col gap-3">
          <Button asChild><a href={requestWhatsAppUrl(contact, service)} target="_blank" rel="noopener noreferrer"><MessageCircle />{t("Ir para WhatsApp")}</a></Button>
          <Button variant="outline" onClick={() => setStep("thanks")}>{t("Aguardar contato")}</Button>
        </div>}
        {step === "thanks" && <div className="mt-6"><CheckCircle2 className="mb-6 h-10 w-10 text-primary" aria-hidden="true" /><Dialog.Close asChild><Button className="w-full">{t("Fechar")}</Button></Dialog.Close></div>}
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}