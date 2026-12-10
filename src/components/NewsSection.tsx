import { t } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import NewsCard from "@/components/NewsCard";
import { articles } from "@/lib/news";

const NewsSection = () => (
  <section id="noticias" className="bg-muted py-12 md:py-20">
    <div className="container mx-auto px-4">
      <div className="mb-8 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
        <div><p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">{t("Notícias & Conteúdo")}</p><h2 className="text-3xl md:text-4xl">{t("Logística em pauta")}</h2></div>
        <Button variant="outline" asChild><Link to="/noticias">{t("Ver todas as publicações ")}<ArrowRight /></Link></Button>
      </div>
      <div className="grid gap-6 md:grid-cols-3">{articles.slice(0, 3).map(article => <NewsCard key={article.slug} article={article} />)}</div>
    </div>
  </section>
);
export default NewsSection;
