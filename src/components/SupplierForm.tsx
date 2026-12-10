import { t } from "@/lib/i18n";
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitSupplier, supplierFormSchema } from "@/lib/supplier-form";

export default function SupplierForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const parsed = supplierFormSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Confira os campos."); return; }
    setBusy(true); setError("");
    try { await submitSupplier(parsed.data); setSent(true); }
    catch (cause) { setError(cause instanceof Error ? cause.message : t("Não foi possível confirmar o envio. Tente novamente.")); }
    finally { setBusy(false); }
  }
  if (sent) return <div role="status" className="space-y-5"><CheckCircle2 className="h-10 w-10 text-primary" /><h2 className="text-2xl">{t("Recebemos sua proposta. Obrigado!")}</h2><Button variant="outline" onClick={() => setSent(false)}>{t("Novo envio")}</Button></div>;
  return <form onSubmit={submit} className="space-y-6" aria-busy={busy}>
    <h2 className="text-2xl">{t("Apresente sua empresa")}</h2>
    <fieldset disabled={busy} className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2"><label htmlFor="supplier-NOME" className="mb-2 block text-sm font-semibold">{t("Nome")}</label><Input id="supplier-NOME" name="NOME" required maxLength={200} autoComplete="name" /></div>
      <div><label htmlFor="supplier-TELEFONE" className="mb-2 block text-sm font-semibold">{t("Telefone com DDD")}</label><Input id="supplier-TELEFONE" name="TELEFONE" type="tel" required maxLength={25} autoComplete="tel-national" /></div>
      <div><label htmlFor="supplier-EMAIL" className="mb-2 block text-sm font-semibold">{t("E-mail")}</label><Input id="supplier-EMAIL" name="EMAIL" type="email" required maxLength={254} autoComplete="email" /></div>
      <div className="sm:col-span-2"><label htmlFor="supplier-PRODUTO" className="mb-2 block text-sm font-semibold">{t("Produto ou serviço oferecido")}</label><Textarea id="supplier-PRODUTO" name="PRODUTO" required maxLength={500} rows={4} /></div>
      <input name="email_address_check" value="" readOnly hidden aria-hidden="true" tabIndex={-1} />
    </fieldset>
    <p className="text-xs leading-relaxed text-muted-foreground">{t("Seus dados serão usados para avaliar esta proposta. ")}<Link className="text-primary underline" to="/politica-de-privacidade">{t("Política de Privacidade")}</Link></p>
    {error && <p role="alert" className="text-sm text-destructive">{t(error)}</p>}
    <Button type="submit" disabled={busy}>{busy && <Loader2 className="animate-spin" />}{t(busy ? "Enviando…" : "Enviar proposta")}</Button>
  </form>;
}
