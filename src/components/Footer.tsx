import { t } from "@/lib/i18n";
import QuoteLink from "@/components/QuoteLink";
import { MapPin, Phone, Mail, Instagram, Linkedin, Facebook, ArrowUpRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { company, companyLocations } from "@/lib/company";
import logo from "@/assets/logo-asaptransportes.png";
import { openCookieSettings } from "@/components/CookieConsent";

const Footer = () => {
  const { pathname } = useLocation();
  const quickLinks = [
    { label: t("A ASAP Transportes"), href: pathname === "/" ? "#sobre" : "/#sobre" },
    { label: t("Serviços"), href: "/servicos" },
    { label: t("Serviços de Terminal"), href: "/servicos#terminal" },
    { label: t("Infraestrutura"), href: "/infraestrutura" },
    { label: t("Notícias"), href: "/noticias" },
  ];
  return (
    <footer className="bg-primary pb-20 text-primary-foreground md:pb-0">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr]">
          <div>
            <a href="/" className="mb-5 inline-block rounded bg-primary-foreground p-3"><img src={logo} alt={t("ASAP Transportes")} className="h-11 w-auto" /></a>
            <p className="mb-5 max-w-md text-sm leading-relaxed text-primary-foreground/80">{t("Mais de 20 anos de experiência em transporte rodoviário e soluções logísticas, com segurança e cuidado em cada operação.")}</p>
            {companyLocations.map(location => <a key={location.id} href={location.mapsUrl} target="_blank" rel="noopener noreferrer" className="mb-4 flex items-start gap-3 text-sm leading-relaxed text-primary-foreground/80 hover:text-primary-foreground"><MapPin className="mt-1 h-4 w-4 shrink-0 text-accent" /><span><strong className="block text-primary-foreground">{t(location.title)}</strong>{t(location.address)}<br />{t(location.detail)}</span></a>)}
          </div>
          <div><h3 className="mb-5 text-base text-primary-foreground">{t("Links rápidos")}</h3><ul className="space-y-3">{quickLinks.map(link => <li key={link.label}><Link to={link.href} className="text-sm text-primary-foreground/80 hover:text-accent">{t(link.label)}</Link></li>)}</ul></div>
          <div><h3 className="mb-5 text-base text-primary-foreground">{t("Fale com a ASAP Transportes")}</h3>
            <div className="space-y-3 text-sm text-primary-foreground/80">
              <a href="tel:1332161600" className="flex items-center gap-3"><Phone className="h-4 w-4 shrink-0 text-accent" />{t("(13) 3216-1600")}</a>
              <QuoteLink className="flex items-center gap-3"><Phone className="h-4 w-4 shrink-0 text-accent" />{t("(13) 99787-8569")}</QuoteLink>
              <a href="mailto:comercial@asaptransportes.com.br" className="flex items-start gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" /><span className="break-all">comercial@asaptransportes.com.br</span></a>
            </div>
            <div className="mt-6 flex flex-wrap gap-5">
              <a href={company.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm hover:text-accent"><Facebook className="h-4 w-4" />{t("Facebook")}<ArrowUpRight className="h-3 w-3" /></a>
              <a href={company.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm hover:text-accent"><Instagram className="h-4 w-4" />{t("Instagram")}<ArrowUpRight className="h-3 w-3" /></a>
              <a href={company.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm hover:text-accent"><Linkedin className="h-4 w-4" />{t("LinkedIn")}<ArrowUpRight className="h-3 w-3" /></a>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-primary-foreground/20 pt-6 text-xs leading-relaxed text-primary-foreground/70 md:flex-row md:items-center md:justify-between">
          <p>2026 {t(company.legalName)} CNPJ: {t(company.cnpj)}{t(". Todos os direitos reservados.")}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/politica-de-privacidade" className="hover:text-primary-foreground">{t("Política de Privacidade")}</Link>
            <button type="button" onClick={openCookieSettings} className="text-left hover:text-primary-foreground">{t("Configurações de cookies")}</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
