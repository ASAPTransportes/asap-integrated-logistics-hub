import { t } from "@/lib/i18n";
import { useState } from "react";
import { Search, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteBlock from "@/components/QuoteBlock";
import WhatsAppButton from "@/components/WhatsAppButton";
import NewsCard from "@/components/NewsCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { articles, filterArticles } from "@/lib/news";
import PhotoBanner from "@/components/PhotoBanner";
import NewsTypewriter from "@/components/NewsTypewriter";
import portPhoto from "@/assets/banner_asa_ptransportes_1.png.asset.json";

const News = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");
  const filtered = filterArticles(query, category);
  return <div className="min-h-screen"><Header /><main className="page-header-offset">
    <PhotoBanner image={portPhoto.url} alt={t("Contêineres e guindaste em operação portuária")} eyebrow={t("ASAP Transportes · Notícias & Conteúdo")} title={<>{t("Notícias sobre")}<NewsTypewriter /></>} description={t("Informação e perspectivas sobre os movimentos que conectam cargas, negócios e destinos.")} />
    <section className="bg-muted py-10 md:py-14"><div className="container mx-auto px-4">
      <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2" aria-label={t("Categorias")}>{["Todos", ...new Set(articles.map(article => article.category))].map(item => <Button key={item} variant={category === item ? "default" : "outline"} aria-pressed={category === item} onClick={() => setCategory(item)}>{t(item)}</Button>)}</div>
        <div className="relative w-full lg:max-w-xs"><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><Input aria-label={t("Buscar publicações")} placeholder={t("Buscar publicações")} value={query} onChange={event => setQuery(event.target.value)} className="h-10 bg-background pl-9 pr-10" />{query && <Button variant="ghost" size="icon" className="absolute right-0 top-0" aria-label={t("Limpar busca")} onClick={() => setQuery("")}><X /></Button>}</div>
      </div>
      {filtered.length > 0 ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{filtered.map(article => <NewsCard key={article.slug} article={article} />)}</div> : <div className="py-16 text-center"><h2 className="mb-3 text-xl">{t("Nenhuma publicação encontrada")}</h2><Button variant="outline" onClick={() => { setQuery(""); setCategory("Todos"); }}>{t("Limpar filtros")}</Button></div>}
    </div></section>
    <QuoteBlock />
  </main><Footer /><WhatsAppButton /></div>;
};
export default News;
