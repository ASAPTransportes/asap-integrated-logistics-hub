import { t } from "@/lib/i18n";
import QuoteLink from "@/components/QuoteLink";
import { Helmet } from "react-helmet-async";
import { Phone, Mail, Linkedin, Instagram, Facebook, ArrowUpRight, MapPin, BriefcaseBusiness } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteBlock from "@/components/QuoteBlock";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { company, companyLocations, whatsappUrl } from "@/lib/company";
import PhotoBanner from "@/components/PhotoBanner";
import terminalPhoto from "@/assets/banner-terminal-de-cargas-asap-transportes-transporte-rodoviario-de-cargas-empresa-de-transporte-de-carga.jpg.asset.json";
import { Link } from "react-router-dom";

const contacts = [
  { title: "Telefone", value: company.phone, url: company.phoneUrl, icon: Phone },
  { title: "WhatsApp", value: company.whatsappDisplay, url: whatsappUrl, icon: Phone },
  { title: "E-mail", value: company.email, url: `mailto:${company.email}`, icon: Mail },
  { title: "Facebook", value: "ASAP Transportes", url: company.facebook, icon: Facebook },
  { title: "LinkedIn", value: "ASAP Transportes", url: company.linkedin, icon: Linkedin },
  { title: "Instagram", value: "@asaptransportes", url: company.instagram, icon: Instagram },
];

const Contact = () => <div className="min-h-screen"><Header /><main className="page-header-offset">
  <Helmet><title>{t("Contato | ASAP Transportes")}</title><meta name="description" content={t("Fale com a ASAP Transportes por telefone, WhatsApp ou e-mail e acompanhe nossas redes sociais.")} /><meta name="robots" content={t("noindex, nofollow")} /><link rel="canonical" href={`${company.siteUrl}/contato`} /></Helmet>
  <PhotoBanner image={terminalPhoto.url} alt={t("Caminhões da ASAP Transportes em frente às docas do terminal")} eyebrow={t("ASAP Transportes · Fale Conosco")} title={<>{t("Contato")}<span className="mt-3 block text-2xl font-medium text-accent md:text-3xl">{t("Vamos conectar sua operação.")}</span></>} description={t("Converse com nossa equipe sobre transporte rodoviário, cargas especiais e serviços de terminal.")}><Button variant="hero" size="lg" asChild><QuoteLink>{t("Falar pelo WhatsApp ")}<ArrowUpRight /></QuoteLink></Button><Button variant="heroOutline" size="lg" asChild><a href="#canais">{t("Outros contatos")}</a></Button></PhotoBanner>
  <section id="canais" className="py-12 md:py-16"><div className="container mx-auto px-4"><div className="mb-8"><p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">{t("Estamos por aqui")}</p><h2 className="text-3xl">{t("Converse com a ASAP Transportes")}</h2></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{contacts.map((contact, index) => <article key={contact.title} className={`rounded-lg p-6 ${index === 0 ? "bg-primary text-primary-foreground" : "bg-muted"}`}><div className="mb-4 flex items-center gap-3"><contact.icon className={`h-6 w-6 ${index === 0 ? "text-accent" : "text-primary"}`} /><h3 className={`text-xl ${index === 0 ? "text-primary-foreground" : "text-primary"}`}>{t(contact.title)}</h3></div><Button variant="link" className={`h-auto max-w-full justify-start whitespace-normal p-0 text-left ${index === 0 ? "text-primary-foreground" : ""}`} asChild>{contact.title === "WhatsApp" ? <QuoteLink><span className="break-all">{t(contact.value)}</span><ArrowUpRight className="shrink-0" /></QuoteLink> : <a href={contact.url} target={contact.url.startsWith("http") ? "_blank" : undefined} rel={contact.url.startsWith("http") ? t("noopener noreferrer") : undefined}><span className="break-all">{t(contact.value)}</span><ArrowUpRight className="shrink-0" /></a>}</Button></article>)}<article className="rounded-lg bg-muted p-6"><div className="mb-4 flex items-center gap-3"><BriefcaseBusiness className="h-6 w-6 text-primary" /><h3 className="text-xl">{t("Trabalhe conosco")}</h3></div><Button variant="link" className="h-auto p-0" asChild><Link to="/carreiras">{t("Conhecer as vagas ")}<ArrowUpRight /></Link></Button></article></div></div></section>
  <section className="border-y border-border py-10"><div className="container mx-auto grid gap-8 px-4 md:grid-cols-2">{companyLocations.map(location => <div key={location.id} className="flex items-start gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary text-accent"><MapPin /></span><div><h2 className="mb-2 text-xl">{t(location.title)}</h2><p className="mb-4 text-muted-foreground">{t(location.address)}<br />{t(location.detail)}</p><Button variant="outline" asChild><a href={location.mapsUrl} target="_blank" rel="noopener noreferrer">{t("Ver no Google Maps ")}<ArrowUpRight /></a></Button></div></div>)}</div></section>
  <QuoteBlock /></main><Footer /><WhatsAppButton /></div>;
export default Contact;