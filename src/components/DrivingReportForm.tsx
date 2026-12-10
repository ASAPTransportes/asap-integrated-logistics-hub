import { t } from "@/lib/i18n";
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { drivingReportSchema, reportTypes, submitDrivingReport } from "@/lib/driving-report";

export default function DrivingReportForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const parsed = drivingReportSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)));
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Confira os campos."); return; }
    setBusy(true); setError("");
    try { await submitDrivingReport(parsed.data); setSent(true); }
    catch (cause) { setError(cause instanceof Error ? cause.message : t("Não foi possível confirmar o envio. Tente novamente.")); }
    finally { setBusy(false); }
  }
  const field = (name: string, label: string, type = "text", maxLength = 200) => <div><label htmlFor={`driving-${name}`} className="mb-2 block text-sm font-semibold">{t(label)}</label><Input id={`driving-${name}`} name={name} type={type} required maxLength={maxLength} /></div>;
  if (sent) return <div role="status" className="space-y-5"><CheckCircle2 className="h-10 w-10 text-primary" /><h2 className="text-2xl">{t("Recebemos sua mensagem. Obrigado!")}</h2><Button variant="outline" onClick={() => setSent(false)}>{t("Novo envio")}</Button></div>;
  return <form onSubmit={submit} className="space-y-6" aria-busy={busy}>
    <h2 className="text-2xl">{t("Conte o que aconteceu")}</h2>
    <fieldset disabled={busy} className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2"><label htmlFor="driving-TIPO_DE_RELATO" className="mb-2 block text-sm font-semibold">{t("Tipo de relato")}</label><select id="driving-TIPO_DE_RELATO" name="TIPO_DE_RELATO" required defaultValue="" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50"><option value="" disabled>{t("Escolha uma opção")}</option>{reportTypes.map(type => <option key={type.value} value={type.value}>{t(type.label)}</option>)}</select></div>
      <div className="sm:col-span-2"><label htmlFor="driving-IDENTIFICACAO_DO_VEICULO" className="mb-2 block text-sm font-semibold">{t("Identificação do veículo")}</label><Textarea id="driving-IDENTIFICACAO_DO_VEICULO" name="IDENTIFICACAO_DO_VEICULO" required maxLength={500} rows={2} /></div>
      {t(field("DATA_DA_OCORRENCIA", "Data da ocorrência", "date"))}
      {t(field("HORARIO_APROXIMADO", "Horário aproximado"))}
      <div className="sm:col-span-2">{t(field("LOCAL_DA_OCORRENCIA", "Local da ocorrência"))}</div>
      <div className="sm:col-span-2"><label htmlFor="driving-O_QUE_ACONTECEU" className="mb-2 block text-sm font-semibold">{t("O que aconteceu?")}</label><Textarea id="driving-O_QUE_ACONTECEU" name="O_QUE_ACONTECEU" required maxLength={500} rows={5} /></div>
      <fieldset className="sm:col-span-2"><legend className="mb-2 text-sm font-semibold">{t("Deseja receber um retorno?")}</legend><div className="flex gap-6">{[{ value: "1", label: t("Sim") }, { value: "2", label: t("Não") }].map(choice => <label key={choice.value} className="flex items-center gap-2 text-sm"><input type="radio" name="DESEJA_RECEBER_UM_RETORNO" value={choice.value} required className="h-4 w-4 accent-primary" />{t(choice.label)}</label>)}</div></fieldset>
      {t(field("NOME", "Nome"))}
      <div><label htmlFor="driving-SMS" className="mb-2 block text-sm font-semibold">{t("Telefone com DDD")}</label><div className="flex items-center gap-2"><span className="text-sm text-muted-foreground">+55</span><Input id="driving-SMS" name="SMS" type="tel" required maxLength={25} autoComplete="tel-national" /></div></div>
      {t(field("EMAIL", "E-mail", "email", 254))}
      <input name="email_address_check" value="" readOnly hidden aria-hidden="true" tabIndex={-1} />
    </fieldset>
    <p className="text-xs leading-relaxed text-muted-foreground">{t("Seus dados serão usados para avaliar este relato. ")}<Link className="text-primary underline" to="/politica-de-privacidade">{t("Política de Privacidade")}</Link></p>
    {error && <p role="alert" className="text-sm text-destructive">{t(error)}</p>}
    <Button type="submit" disabled={busy}>{busy && <Loader2 className="animate-spin" />}{t(busy ? "Enviando…" : "Enviar relato")}</Button>
  </form>;
}