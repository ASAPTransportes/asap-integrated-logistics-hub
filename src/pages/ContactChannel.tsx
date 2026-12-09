import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { CheckCircle2, Loader2, Mail } from "lucide-react";
import Header from "@/components/Header";
import DrivingReportForm from "@/components/DrivingReportForm";
import Footer from "@/components/Footer";
import PhotoBanner from "@/components/PhotoBanner";
import QuoteBlock from "@/components/QuoteBlock";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSubmissionSchema, submitContact, contactEmailUrl } from "@/lib/contact-submission";
import { company } from "@/lib/company";
import photo from "@/assets/banner-frota-na-estrada-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.jpg.asset.json";
export default function ContactChannel({ kind }: { kind: "driving" | "supplier" }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ id: string; emailUrl: string }>();
  const driving = kind === "driving";
  const title = driving ? "Como estou dirigindo" : "Seja um fornecedor";
  const path = driving ? "/como-estou-dirigindo" : "/seja-um-fornecedor";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (busy) return;
    const parsed = contactSubmissionSchema.safeParse({ ...Object.fromEntries(new FormData(event.currentTarget)), kind });
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Confira os campos."); return; }
    setBusy(true); setError("");
    try { const saved = await submitContact(parsed.data); setResult({ id: saved.id, emailUrl: contactEmailUrl(parsed.data, saved.id) }); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Não foi possível registrar."); }
    finally { setBusy(false); }
  }
  const field = (name: string, label: string, type = "text", maxLength = 200) => <div><label htmlFor={`channel-${name}`} className="mb-2 block text-sm font-semibold">{label}</label><Input id={`channel-${name}`} name={name} type={type} required maxLength={maxLength} /></div>;
  return <div className="min-h-screen"><Helmet><title>{title} | ASAP Transportes</title><meta name="description" content={driving ? "Envie seu relato sobre a condução dos motoristas da ASAP Transportes." : "Apresente sua empresa, produtos e serviços à ASAP Transportes."} /><meta name="robots" content="noindex, nofollow" /><link rel="canonical" href={`${company.siteUrl}${path}`} /></Helmet><Header /><main className="page-header-offset"><PhotoBanner image={photo.url} alt="Caminhões da ASAP Transportes" eyebrow="ASAP Transportes · Fale Conosco" title={title} description={driving ? "Segurança e responsabilidade em cada trajeto. Compartilhe seu relato com a nossa equipe." : "Parcerias que fortalecem a operação. Apresente seus produtos e serviços."} /><section className="container mx-auto px-4 py-12 md:py-16"><div className="mx-auto max-w-2xl">{driving ? <DrivingReportForm /> : result ? <div role="status" className="space-y-5"><CheckCircle2 className="h-10 w-10 text-primary" /><h2 className="text-2xl">{driving ? "Relato registrado" : "Proposta registrada"}</h2><p className="text-muted-foreground">Protocolo: {result.id}</p><p className="leading-relaxed text-muted-foreground">Seu conteúdo foi registrado com segurança. Para encaminhá-lo também a {company.contactFormsEmail}, envie a mensagem pelo seu aplicativo de e-mail.</p><Button asChild><a href={result.emailUrl}><Mail />Enviar também por e-mail</a></Button><Button variant="outline" className="ml-2" onClick={() => setResult(undefined)}>Novo envio</Button></div> : <form onSubmit={submit} className="space-y-6" aria-busy={busy}><h2 className="text-2xl">{driving ? "Conte o que aconteceu" : "Apresente sua empresa"}</h2><fieldset disabled={busy} className="grid gap-5 sm:grid-cols-2">{field("name", "Nome", "text", 100)}{field("email", "E-mail", "email", 254)}{field("phone", "Telefone com DDD", "tel", 25)}{driving ? <>{field("plate", "Placa do veículo", "text", 8)}{field("occurredAt", "Data e horário", "datetime-local", 30)}{field("location", "Local do ocorrido")}</> : <>{field("company", "Empresa")}{field("category", "Produtos ou serviços oferecidos")}</>}<div className="sm:col-span-2"><label htmlFor="channel-message" className="mb-2 block text-sm font-semibold">{driving ? "Relato" : "Apresentação da proposta"}</label><Textarea id="channel-message" name="message" required minLength={10} maxLength={3000} rows={6} /></div><input name="website" value="" readOnly hidden aria-hidden="true" tabIndex={-1} /></fieldset><p className="text-xs leading-relaxed text-muted-foreground">Seus dados serão usados para avaliar esta solicitação. <Link className="text-primary underline" to="/politica-de-privacidade">Política de Privacidade</Link></p>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}<Button type="submit" disabled={busy}>{busy && <Loader2 className="animate-spin" />}{busy ? "Registrando…" : driving ? "Enviar relato" : "Enviar proposta"}</Button></form>}</div></section><QuoteBlock /></main><Footer /><WhatsAppButton /></div>;
}
