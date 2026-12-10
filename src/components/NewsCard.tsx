import { t } from "@/lib/i18n";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { type BlogArticle, formatArticleDate } from "@/lib/news";

const NewsCard = ({ article }: { article: BlogArticle }) => (
  <article className="photo-card group overflow-hidden rounded-xl border border-border bg-card shadow-card transition-shadow duration-300 hover:shadow-lg">
    <Link to={`/noticias/${article.slug}`} className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <div className={`${article.imageCaption ? "aspect-video" : "aspect-[16/10]"} overflow-hidden`}><img src={article.image} alt={article.imageAlt} loading="lazy" className={`h-full w-full object-cover ${article.imageCaption ? "" : "transition-transform duration-300 motion-safe:group-hover:scale-105"}`} /></div>
      <div className="photo-card-body bg-card p-5 md:p-6">
        <p className="mb-3 text-xs font-semibold uppercase text-muted-foreground">{article.category} <span className="mx-2 text-accent">/</span> {article.readingMinutes}{t(" min de leitura")}</p>
        <h3 lang="pt-BR" className="mb-3 text-xl leading-snug">{article.title}</h3>
        <p lang="pt-BR" className="mb-5 text-sm leading-relaxed text-muted-foreground">{article.excerpt}</p>
        <div className="flex items-center justify-between gap-3 border-t border-border pt-4 text-xs"><time dateTime={article.date} className="text-muted-foreground">{formatArticleDate(article.date)}</time><span className="flex items-center gap-1.5 font-semibold text-primary">{t("Ler artigo ")}<ArrowUpRight className="h-4 w-4" /></span></div>
      </div>
    </Link>
  </article>
);
export default NewsCard;
