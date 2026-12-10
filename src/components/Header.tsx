import { t } from "@/lib/i18n";
import QuoteLink from "@/components/QuoteLink";
import { useEffect, useState } from "react";
import { Menu, Phone, ChevronDown, ArrowUpRight, Instagram, Linkedin, Facebook, Truck, Container } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Link, useLocation } from "react-router-dom";
import { company, transportServices, terminalServices } from "@/lib/company";
import aeoMark from "@/assets/aeo-conformidade-qualificado.png.asset.json";
import logo from "@/assets/logo-asaptransportes.png";
import { terminalServicePaths } from "@/lib/service-content";
import { Sheet, SheetContent, SheetTitle, SheetDescription, SheetTrigger } from "@/components/ui/sheet";
import LanguageSelector from "@/components/LanguageSelector";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [mobileContactOpen, setMobileContactOpen] = useState(false);
  const location = useLocation();
  const closeMenus = () => { setIsMenuOpen(false); setServicesOpen(false); setMobileServicesOpen(false); setContactOpen(false); setMobileContactOpen(false); setCompanyOpen(false); setMobileCompanyOpen(false); };
  useEffect(() => { closeMenus(); }, [location.pathname]);
  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => { if (event.key === "Escape") closeMenus(); };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, []);
  const navLinks = [{ label: t("Início"), href: "/" }, { label: t("A empresa"), href: "/a-empresa" }, { label: t("Frota e Estrutura"), href: "/infraestrutura" }, { label: t("Notícias"), href: "/noticias" }];
  const activeClass = (path: string) => location.pathname === path ? "bg-primary/5 text-primary" : "text-muted-foreground";
  return (
    <header className="site-header fixed inset-x-0 top-0 z-40 border-b border-border bg-background shadow-card">
      <div className="hidden h-7 bg-primary text-primary-foreground md:block">
        <div className="container mx-auto flex h-full items-center justify-between px-4 text-[11px]">
          <span>{t("20 anos conectando operações e destinos")}</span>
          <div className="flex items-center gap-4">
            <LanguageSelector compact />
            <a href={company.clientAreaUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1">{t("Área do cliente ")}<ArrowUpRight className="h-3 w-3" /></a>
            <a href="tel:1332161600" className="flex items-center gap-1.5"><Phone className="h-3 w-3 text-accent" />{t("(13) 3216-1600")}</a>
            <a href={company.facebook} target="_blank" rel="noopener noreferrer" aria-label={t("Facebook da ASAP Transportes")}><Facebook className="h-3.5 w-3.5" /></a>
            <a href={company.instagram} target="_blank" rel="noopener noreferrer" aria-label={t("Instagram da ASAP Transportes")}><Instagram className="h-3.5 w-3.5" /></a>
            <a href={company.linkedin} target="_blank" rel="noopener noreferrer" aria-label={t("LinkedIn da ASAP Transportes")}><Linkedin className="h-3.5 w-3.5" /></a>
          </div>
        </div>
      </div>
      <div className="container mx-auto flex h-[72px] items-center justify-between gap-3 px-4 md:h-[84px]">
        <div className="flex shrink-0 items-center gap-2 md:gap-3">
          <Link to="/" onClick={closeMenus} aria-label={t("ASAP Transportes — início")} className="flex shrink-0 items-center gap-3">
            <img src={logo} alt={t("ASAP Transportes")} className="h-11 w-auto md:h-14" />
            <span className="hidden border-l border-border pl-3 text-xs font-medium leading-relaxed text-muted-foreground 2xl:block">{t("Transporte &")}<br />{t("Logística integrada")}</span>
          </Link>
          <img src={aeoMark.url} alt={t("AEO Qualificado")} className="h-14 w-24 object-contain md:h-16 md:w-28" />
        </div>
        <nav aria-label={t("Navegação principal")} className="hidden items-center gap-1 xl:flex">
          {navLinks.slice(0, 1).map(link => <Button key={link.label} variant="ghost" className={`px-3 ${activeClass(link.href)}`} asChild><Link to={link.href}>{t(link.label)}</Link></Button>)}
          <Popover open={companyOpen} onOpenChange={setCompanyOpen}>
            <PopoverTrigger asChild><Button variant="ghost" className={`px-3 ${location.pathname.startsWith("/a-empresa") ? "text-primary" : "text-muted-foreground"}`}>{t("A empresa ")}<ChevronDown /></Button></PopoverTrigger>
            <PopoverContent align="start" className="w-56 p-2">{[{ label: t("Sobre nós"), href: "/a-empresa" }, { label: t("Nossa história"), href: "/a-empresa/nossa-historia" }].map(item => <Button key={item.href} variant="ghost" className="w-full justify-between" asChild><Link to={item.href} onClick={closeMenus}>{t(item.label)}<ArrowUpRight /></Link></Button>)}</PopoverContent>
          </Popover>
          <Popover open={servicesOpen} onOpenChange={setServicesOpen}>
            <div className="flex items-center rounded-md bg-muted/60">
              <PopoverTrigger asChild><Button variant="ghost" className={`rounded-r-none px-3 ${location.pathname.startsWith("/servicos") ? "text-primary" : "text-muted-foreground"}`}>{t("Serviços")}</Button></PopoverTrigger>
              <PopoverTrigger asChild><Button variant="ghost" size="icon" className="w-8 rounded-l-none" aria-label={t("Ver opções de serviços")}><ChevronDown className={servicesOpen ? "rotate-180" : ""} /></Button></PopoverTrigger>
              <PopoverContent align="center" className="w-[min(740px,calc(100vw-32px))] p-5" onOpenAutoFocus={event => event.preventDefault()}>
                <div className="grid grid-cols-[1.15fr_1fr] gap-6">
                  <div><p className="mb-3 flex items-center gap-3 rounded-md bg-primary p-4 text-lg font-bold text-primary-foreground"><Truck className="h-6 w-6 text-accent" />{t("Transporte")}</p>{transportServices.map(service => <Button key={service.value} variant="ghost" className="h-auto w-full justify-start whitespace-normal py-2.5 text-left text-sm" asChild><Link to={`/servicos/${service.value}`} onClick={closeMenus}>{t(service.value === "dta" ? "DTA" : service.label)}<ArrowUpRight className="ml-auto" /></Link></Button>)}</div>
                  <div className="border-l border-border pl-6"><p className="mb-3 flex items-center gap-3 rounded-md bg-muted p-4 text-lg font-bold text-primary"><Container className="h-6 w-6 text-primary" />{t("Serviços de Terminal")}</p>{terminalServices.map(service => <Button key={service.value} variant="ghost" className="h-auto w-full justify-start whitespace-normal py-3 text-left text-sm" asChild><Link to={terminalServicePaths[service.value]} onClick={closeMenus}>{t(service.label)}<ArrowUpRight className="ml-auto" /></Link></Button>)}<Button variant="default" className="mt-4 w-full" asChild><Link to="/servicos" onClick={closeMenus}>{t("Todos os serviços ")}<ArrowUpRight /></Link></Button></div>
                </div>
              </PopoverContent>
            </div>
          </Popover>
          {navLinks.slice(2).map(link => <Button key={link.label} variant="ghost" className={`px-3 ${activeClass(link.href)}`} asChild><Link to={link.href}>{t(link.label)}</Link></Button>)}
          <Popover open={contactOpen} onOpenChange={setContactOpen}>
            <PopoverTrigger asChild><Button variant="ghost" className={`px-3 ${["/carreiras", "/contato"].includes(location.pathname) ? "text-primary" : "text-muted-foreground"}`}>{t("Fale Conosco ")}<ChevronDown className={contactOpen ? "rotate-180" : ""} /></Button></PopoverTrigger>
            <PopoverContent align="end" className="w-64 p-2" onOpenAutoFocus={event => event.preventDefault()}>
              <Button variant="ghost" className="w-full justify-between" asChild><Link to="/carreiras" onClick={closeMenus}>{t("Carreiras ")}<ArrowUpRight /></Link></Button>
              <Button variant="ghost" className="w-full justify-between" asChild><Link to="/contato" onClick={closeMenus}>{t("Contato ")}<ArrowUpRight /></Link></Button>
              <Button variant="ghost" className="w-full justify-between" asChild><Link to="/como-estou-dirigindo" onClick={closeMenus}>{t("Como estou dirigindo ")}<ArrowUpRight /></Link></Button>
              <Button variant="ghost" className="w-full justify-between" asChild><Link to="/seja-um-fornecedor" onClick={closeMenus}>{t("Seja um fornecedor ")}<ArrowUpRight /></Link></Button>
            </PopoverContent>
          </Popover>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="hidden lg:inline-flex" asChild><a href={company.clientAreaUrl} target="_blank" rel="noopener noreferrer">{t("Área do cliente ")}<ArrowUpRight /></a></Button>
          <Button variant="cta" className="hidden sm:inline-flex" asChild><QuoteLink onClick={closeMenus}>{t("Faça um Orçamento ")}<ArrowUpRight /></QuoteLink></Button>
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild><Button variant="ghost" size="icon" className="h-11 w-11 xl:hidden" aria-label={t("Abrir menu")}><Menu className="h-5 w-5" /></Button></SheetTrigger>
            <SheetContent className="mobile-menu-sheet flex h-[100dvh] w-full flex-col gap-0 p-0 sm:max-w-md xl:hidden">
              <div className="flex h-20 shrink-0 items-center border-b border-border px-5"><Link to="/" onClick={closeMenus} aria-label={t("ASAP Transportes — início")}><img src={logo} alt={t("ASAP Transportes")} className="h-12 w-auto" /></Link></div>
              <SheetTitle className="sr-only">{t("Menu da ASAP Transportes")}</SheetTitle><SheetDescription className="sr-only">{t("Páginas, serviços e canais de contato.")}</SheetDescription>
              <nav id="mobile-menu" aria-label={t("Navegação no celular")} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4">
                <div className="mb-3"><LanguageSelector /></div>
                {navLinks.slice(0, 1).map(link => <Button key={link.label} variant="ghost" className={`mb-1 h-12 w-full justify-between px-3 text-base ${activeClass(link.href)}`} asChild><Link to={link.href} onClick={closeMenus} aria-current={location.pathname === link.href ? "page" : undefined}>{t(link.label)}<ArrowUpRight className="h-4 w-4 opacity-50" /></Link></Button>)}
                <Button variant="ghost" className="mb-1 h-12 w-full justify-between px-3 text-base" onClick={() => setMobileCompanyOpen(!mobileCompanyOpen)} aria-expanded={mobileCompanyOpen}>{t("A empresa")}<ChevronDown /></Button>
                {mobileCompanyOpen && <div className="mb-3 bg-muted p-2">{[{ label: t("Sobre nós"), href: "/a-empresa" }, { label: t("Nossa história"), href: "/a-empresa/nossa-historia" }].map(item => <Button key={item.href} variant="ghost" className="h-12 w-full justify-start" asChild><Link to={item.href} onClick={closeMenus}>{t(item.label)}</Link></Button>)}</div>}
                <Button variant="ghost" className="mb-1 h-12 w-full justify-between px-3 text-base" onClick={() => { setMobileServicesOpen(!mobileServicesOpen); setMobileContactOpen(false); }} aria-expanded={mobileServicesOpen} aria-controls="mobile-services">{t("Serviços")}<ChevronDown className={`h-4 w-4 transition-transform motion-reduce:transition-none ${mobileServicesOpen ? "rotate-180" : ""}`} /></Button>
                {mobileServicesOpen && <div id="mobile-services" className="mb-4 rounded-lg bg-muted p-3"><p className="mb-2 flex items-center gap-2 rounded-md bg-primary p-3 text-sm font-bold text-primary-foreground"><Truck className="h-5 w-5 text-accent" />{t("Transporte")}</p>{transportServices.map(service => <Button key={service.value} variant="ghost" className="h-auto min-h-11 w-full justify-start whitespace-normal px-3 py-3 text-left text-sm" asChild><Link to={`/servicos/${service.value}`} onClick={closeMenus}>{t(service.value === "dta" ? "DTA" : service.label)}</Link></Button>)}<p className="mb-2 mt-3 flex items-center gap-2 border-t border-border px-3 pt-4 text-sm font-bold text-primary"><Container className="h-5 w-5" />{t("Serviços de Terminal")}</p>{terminalServices.map(service => <Button key={service.value} variant="ghost" className="h-auto min-h-11 w-full justify-start whitespace-normal px-3 py-3 text-left text-sm" asChild><Link to={terminalServicePaths[service.value]} onClick={closeMenus}>{t(service.label)}</Link></Button>)}<Button variant="default" className="mt-3 h-11 w-full" asChild><Link to="/servicos" onClick={closeMenus}>{t("Todos os serviços ")}<ArrowUpRight /></Link></Button></div>}
                {navLinks.slice(2).map(link => <Button key={link.label} variant="ghost" className={`mb-1 h-12 w-full justify-between px-3 text-base ${activeClass(link.href)}`} asChild><Link to={link.href} onClick={closeMenus} aria-current={location.pathname === link.href ? "page" : undefined}>{t(link.label)}<ArrowUpRight className="h-4 w-4 opacity-50" /></Link></Button>)}
                <Button variant="ghost" className="h-12 w-full justify-between px-3 text-base" aria-expanded={mobileContactOpen} aria-controls="mobile-contact" onClick={() => { setMobileContactOpen(!mobileContactOpen); setMobileServicesOpen(false); }}>{t("Fale Conosco ")}<ChevronDown className={`h-4 w-4 transition-transform motion-reduce:transition-none ${mobileContactOpen ? "rotate-180" : ""}`} /></Button>
                {mobileContactOpen && <div id="mobile-contact" className="mt-2 rounded-lg bg-muted p-2"><Button variant="ghost" className="h-12 w-full justify-between" asChild><Link to="/carreiras" onClick={closeMenus}>{t("Carreiras")}<ArrowUpRight /></Link></Button><Button variant="ghost" className="h-12 w-full justify-between" asChild><Link to="/contato" onClick={closeMenus}>{t("Contato")}<ArrowUpRight /></Link></Button><Button variant="ghost" className="h-12 w-full justify-between" asChild><Link to="/como-estou-dirigindo" onClick={closeMenus}>{t("Como estou dirigindo")}<ArrowUpRight /></Link></Button><Button variant="ghost" className="h-12 w-full justify-between" asChild><Link to="/seja-um-fornecedor" onClick={closeMenus}>{t("Seja um fornecedor")}<ArrowUpRight /></Link></Button></div>}
              </nav>
              <div className="mobile-menu-footer shrink-0 border-t border-border bg-background px-5 pt-4"><Button variant="cta" className="h-12 w-full" asChild><QuoteLink onClick={closeMenus}>{t("Faça um Orçamento ")}<ArrowUpRight /></QuoteLink></Button><Button variant="outline" className="mt-2 h-12 w-full" asChild><a href={company.clientAreaUrl} target="_blank" rel="noopener noreferrer">{t("Área do cliente ")}<ArrowUpRight /></a></Button><div className="mt-3 flex items-center justify-between"><Button variant="ghost" className="h-11 px-0 text-sm" asChild><a href={company.phoneUrl}><Phone className="h-4 w-4" />{t(company.phone)}</a></Button><div className="flex"><Button variant="ghost" size="icon" className="h-11 w-11" asChild><a href={company.facebook} target="_blank" rel="noopener noreferrer" aria-label={t("Facebook da ASAP Transportes")}><Facebook /></a></Button><Button variant="ghost" size="icon" className="h-11 w-11" asChild><a href={company.instagram} target="_blank" rel="noopener noreferrer" aria-label={t("Instagram da ASAP Transportes")}><Instagram /></a></Button><Button variant="ghost" size="icon" className="h-11 w-11" asChild><a href={company.linkedin} target="_blank" rel="noopener noreferrer" aria-label={t("LinkedIn da ASAP Transportes")}><Linkedin /></a></Button></div></div></div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
export default Header;
