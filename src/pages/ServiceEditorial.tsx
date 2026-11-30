import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { company, whatsappUrl } from "@/lib/company";
import { serviceContent, type EditorialEntry, type ServiceContent } from "@/lib/service-content";
import { servicePhotos } from "@/lib/service-photos";
import roadPhoto from "@/assets/truck-road.png";
import projectPhoto from "@/assets/truck-project.jpg";
import loadingAsset from "@/assets/container-loading.webp.asset.json";
import storageAsset from "@/assets/container-storage.webp.asset.json";
import palletsAsset from "@/assets/cargo-pallets.webp.asset.json";

const terminalPhotos: Record<string, { url: string; alt: string }> = {
  "estufagem-desova-container": { url: loadingAsset.url, alt: "Imagem ilustrativa de contêiner aberto com caixas e empilhadeira" },
  "armazenagem-container-cheio-vazio": { url: storageAsset.url, alt: "Imagem ilustrativa de contêineres em pátio de armazenagem" },
  "peacao-paletizacao-cargas": { url: palletsAsset.url, alt: "Imagem ilustrativa de caixas sobre paletes com cintas de contenção" },
};

const contactUrl = (name: string) => `${whatsappUrl}?text=${encodeURIComponent(`Olá! Gostaria de solicitar uma cotação de ${name}.`)}`;

function EditorialText({ entries, service }: { entries: EditorialEntry[]; service: ServiceContent }) {
  return entries.map((entry, index) => {
    const key = `${index}-${entry.type}`;
    if (entry.type === "h2") return <h2 key={key} className="mb-5 mt-10 text-2xl leading-snug first:mt-0 md:text-3xl">{entry.text}</h2>;
    if (entry.type === "h3") return <h3 key={key} className="mb-4 mt-6 text-lg">{entry.text}</h3>;
    if (entry.type === "p") return <p key={key} className="mb-6 text-base leading-8 text-foreground">{entry.text}</p>;
    if (entry.type === "list") return <ul key={key} className="mb-8 grid gap-4 sm:grid-cols-2">{entry.items?.map(item => <li key={item} className="flex items-start gap-3"><Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-primary" /><span className="leading-7">{item}</span></li>)}</ul>;
    if (entry.type === "cta") return <Button key={key} variant="cta" size="lg" className="h-auto min-h-12 whitespace-normal py-3 text-left" asChild><a href={contactUrl(service.name)} target="_blank" rel="noopener noreferrer">{entry.text}<ArrowRight className="shrink-0" /></a></Button>;
    return null;
  });
}

function ServiceFaq({ entries }: { entries: EditorialEntry[] }) {
  const questions = entries.flatMap((entry, index) => entry.type === "h3" ? [{ question: entry.text, answer: entries[index + 1]?.text }] : []);
  return <><h2 className="mb-8 text-2xl leading-snug md:text-3xl">{entries[0]?.text}</h2>
    <Accordion type="multiple">{questions.map((item, index) => <AccordionItem key={item.question} value={`question-${index}`}>
      <AccordionTrigger className="gap-5 text-left text-base leading-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring">{item.question}</AccordionTrigger>
      <AccordionContent forceMount className="text-base leading-8 text-foreground" data-editorial-answer>{item.answer}</AccordionContent>
    </AccordionItem>)}</Accordion>
  </>;
}

export default function ServiceEditorial({ serviceId }: { serviceId: string }) {
  const service = serviceContent.find(item => item.id === serviceId);
  if (!service) return null;
  const hero = service.blocks[0];
  const paragraphs = hero.filter(entry => entry.type === "p");
  const photo = service.id === "cargas-projeto" ? projectPhoto : roadPhoto;
  const terminalPhoto = terminalPhotos[service.id];
  const approvedPhotos = servicePhotos[service.id];
  const pageUrl = `${company.siteUrl}${service.path}`;
  const relatedNames = service.blocks[7].find(entry => entry.type === "list")?.items ?? [];
  const final = service.blocks[8];
  const schema = [
    { "@context": "https://schema.org", "@type": "Service", name: service.name, serviceType: service.name, description: service.description, url: pageUrl, provider: { "@id": `${company.siteUrl}/#organization` }, ...(service.terminal ? {} : { areaServed: { "@type": "Country", name: "Brasil" } }) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Início", item: `${company.siteUrl}/` }, { "@type": "ListItem", position: 2, name: "Serviços", item: `${company.siteUrl}/servicos` }, { "@type": "ListItem", position: 3, name: service.name, item: pageUrl }] },
  ];
  return <div className="min-h-screen">
    <Helmet><title>{service.title}</title><meta name="description" content={service.description} /><link rel="canonical" href={pageUrl} /><meta name="robots" content="noindex, nofollow" /><meta property="og:title" content={service.title} /><meta property="og:description" content={service.description} /><meta property="og:url" content={pageUrl} /><meta property="og:type" content="website" /><meta property="og:locale" content="pt_BR" /><meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content={service.title} /><meta name="twitter:description" content={service.description} /><script type="application/ld+json">{JSON.stringify(schema)}</script></Helmet>
    <Header />
    <main>
      <section className="page-header-offset">
        <div className="page-hero-frame bg-secondary text-photo-foreground">
          <img src={approvedPhotos?.banner.url ?? terminalPhoto?.url ?? photo} alt={approvedPhotos?.banner.alt ?? terminalPhoto?.alt ?? (service.id === "cargas-projeto" ? "Caminhão da ASAP com carga e guindaste em operação de movimentação" : "Caminhão da ASAP com contêiner vermelho junto a uma rodovia")} width={approvedPhotos?.banner.width ?? 1672} height={approvedPhotos?.banner.height ?? 941} fetchPriority="high" className="hero-photo-settle absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-home-photo-overlay" />
          <div className="container relative mx-auto page-hero-content px-5 md:px-4">
            <div className="max-w-3xl"><p className="page-hero-eyebrow hero-reveal hero-reveal-1"><span className="h-0.5 w-8 shrink-0 bg-accent" />ASAP Transportes · {service.terminal ? "Serviços de terminal" : "Transporte de cargas"}</p><h1 className="page-hero-title text-photo-foreground hero-reveal hero-reveal-2">{service.name}</h1><p className="page-hero-lead hero-reveal hero-reveal-3">{paragraphs[1]?.text}</p><div className="page-hero-actions hero-reveal hero-reveal-4"><Button variant="hero" size="lg" className="h-auto min-h-12 whitespace-normal py-3 text-left" asChild><a href={contactUrl(service.name)} target="_blank" rel="noopener noreferrer">{hero.find(entry => entry.type === "cta")?.text}<ArrowRight className="shrink-0" /></a></Button></div></div>
            {terminalPhoto && <p className="mt-6 text-xs text-photo-foreground">Imagem ilustrativa · não representa instalações da ASAP</p>}
          </div>
        </div>
      </section>
      <section className="bg-background py-12 md:py-16"><div className="mx-auto max-w-[76ch] px-5"><p className="text-lg leading-8 text-foreground">{paragraphs[0]?.text}</p></div></section>
      {service.blocks.slice(1, 6).map((entries, index) => {
        const editorialPhoto = approvedPhotos?.editorial[index];
        if (editorialPhoto) {
          return <section key={index} className={`py-12 md:py-16 ${index % 2 === 0 ? "bg-muted" : "bg-background"}`}>
            <div className="container mx-auto grid items-center gap-8 px-5 lg:grid-cols-2 lg:gap-14">
              <div className={`min-w-0 ${index === 2 ? "lg:order-2" : ""}`}>
                <EditorialText entries={entries} service={service} />
                {index === 2 && <Button variant="outline" size="lg" asChild><a href={contactUrl(service.name)} target="_blank" rel="noopener noreferrer">Solicitar cotação <ArrowRight /></a></Button>}
              </div>
              <img src={editorialPhoto.url} alt={editorialPhoto.alt} width={editorialPhoto.width} height={editorialPhoto.height} loading="lazy" decoding="async" className={`h-auto w-full rounded-xl ${index === 2 ? "lg:order-1" : ""}`} />
            </div>
          </section>;
        }
        return <section key={index} className={`py-12 md:py-16 ${index % 2 === 0 ? "bg-muted" : "bg-background"}`}><div className="mx-auto max-w-[76ch] px-5"><div className={index === 3 ? "border-l-2 border-accent pl-5" : ""}><EditorialText entries={entries} service={service} /></div>{index === 2 && <Button variant="outline" size="lg" asChild><a href={contactUrl(service.name)} target="_blank" rel="noopener noreferrer">Solicitar cotação <ArrowRight /></a></Button>}{editorialPhoto && <img src={editorialPhoto.url} alt={editorialPhoto.alt} width={editorialPhoto.width} height={editorialPhoto.height} loading="lazy" decoding="async" className="mt-8 h-auto w-full rounded-xl" />}</div></section>;
      })}
      <section className="bg-background py-12 md:py-16"><div className="mx-auto max-w-[76ch] px-5"><ServiceFaq entries={service.blocks[6]} /></div></section>
      <section className="bg-muted py-12 md:py-16"><div className="container mx-auto max-w-5xl px-5"><h2 className="mb-5 text-2xl md:text-3xl">{service.blocks[7][0]?.text}</h2><p className="mb-8 max-w-[76ch] leading-8">{service.blocks[7].find(entry => entry.type === "p")?.text}</p><div className="grid gap-4 sm:grid-cols-2">{relatedNames.map(name => { const related = serviceContent.find(item => item.name === name); return related ? <Link key={name} to={related.path} className="flex items-center justify-between gap-4 rounded-lg border border-border bg-card p-5 font-semibold transition-colors hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"><span>{name}</span><ArrowRight className="h-5 w-5 shrink-0" /></Link> : null; })}</div></div></section>
      <section className="bg-primary py-14 text-primary-foreground md:py-20"><div className="container mx-auto max-w-5xl px-5"><h2 className="mb-5 max-w-3xl text-2xl leading-snug text-primary-foreground md:text-4xl">{final[0]?.text}</h2>{final.filter(entry => entry.type === "p").map(entry => <p key={entry.text} className="mb-6 max-w-2xl leading-8">{entry.text}</p>)}<div className="flex flex-wrap gap-4"><Button variant="hero" size="lg" asChild><a href={contactUrl(service.name)} target="_blank" rel="noopener noreferrer">Falar com o comercial <ArrowRight /></a></Button><Button variant="ghost" size="lg" className="h-auto whitespace-normal text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" asChild><Link to="/servicos">Conhecer todos os serviços <ArrowRight /></Link></Button></div></div></section>
    </main><Footer /><WhatsAppButton />
  </div>;
}