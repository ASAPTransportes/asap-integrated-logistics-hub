import { t } from "@/lib/i18n";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Clock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteBlock from "@/components/QuoteBlock";
import WhatsAppButton from "@/components/WhatsAppButton";
import NewsCard from "@/components/NewsCard";
import { Button } from "@/components/ui/button";
import { articles, formatArticleDate } from "@/lib/news";
import NotFound from "@/pages/NotFound";

const NewsArticle = () => {
  const { slug } = useParams();
  const article = articles.find(item => item.slug === slug);
  if (!article) return <NotFound />;
  return <div className="min-h-screen"><Header /><main className="page-header-offset">
    <article lang="pt-BR">
      <div className="container relative mx-auto page-hero-content px-4 pb-8 md:pb-10">
        <Button variant="ghost" className="absolute left-4 top-3 px-0 hover:bg-transparent md:top-8" asChild><Link to="/noticias"><ArrowLeft />{t("Todas as publicações")}</Link></Button>
        <div className="max-w-4xl"><p className="page-hero-eyebrow text-muted-foreground hero-reveal hero-reveal-1"><span className="h-0.5 w-8 shrink-0 bg-accent" />{article.category}</p><h1 className="page-hero-title hero-reveal hero-reveal-2">{article.title}</h1><p className="page-hero-lead mb-6 text-muted-foreground hero-reveal hero-reveal-3">{article.excerpt}</p><div className="hero-reveal hero-reveal-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground"><span>{t("Por ASAP Transportes")}</span><time dateTime={article.date}>{formatArticleDate(article.date)}</time><span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{article.readingMinutes}{t(" min de leitura")}</span></div></div>
      </div>
      <figure className="container mx-auto px-4"><img src={article.image} alt={article.imageAlt} className="max-h-[620px] w-full rounded-lg object-contain" />{article.imageCaption && <figcaption className="mt-3 text-sm text-muted-foreground">{article.imageCaption}</figcaption>}</figure>
      <div className="mx-auto max-w-3xl space-y-9 px-4 py-10 md:py-16">{article.sections.map(section => <section key={section.title}><h2 className="mb-4 text-2xl">{section.title}</h2><div className="space-y-4">{section.paragraphs.map(paragraph => <p key={paragraph} className="text-base leading-8 text-muted-foreground">{paragraph}</p>)}{section.items && <ul className="list-disc space-y-2 pl-6 text-base leading-8 text-muted-foreground">{section.items.map(item => <li key={item}>{item}</li>)}</ul>}</div></section>)}{article.editorialNote && <aside className="border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground"><h2 className="mb-3 text-lg text-foreground">{t("Fonte e nota editorial")}</h2><p>{article.editorialNote}</p>{article.source && <a href={article.source.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-primary underline underline-offset-4">{article.source.label}</a>}</aside>}{article.relatedLinks && <div className="flex flex-wrap gap-3">{article.relatedLinks.map(link => <Button key={link.path} variant="outline" asChild><Link to={link.path}>{link.label}</Link></Button>)}</div>}
      {article.gallery && <section aria-labelledby="article-gallery-title"><h2 id="article-gallery-title" className="mb-6 text-2xl">Registros da comemoração</h2><div className="grid items-start gap-6 sm:grid-cols-2">{article.gallery.map(photo => <figure key={photo.image} className="overflow-hidden rounded-lg border border-border bg-card"><img src={photo.image} alt={photo.alt} loading="lazy" className="h-auto w-full" /><figcaption className="p-4 text-sm leading-relaxed text-muted-foreground">{photo.caption}</figcaption></figure>)}</div></section>}
      <Button variant="outline" asChild><Link to="/noticias"><ArrowLeft />{t("Voltar às publicações")}</Link></Button></div>
    </article>
    <section className="bg-muted py-12"><div className="container mx-auto px-4"><h2 className="mb-7 text-2xl">{t("Outras leituras")}</h2><div className="grid gap-6 md:grid-cols-2">{articles.filter(item => item.slug !== slug).slice(0, 2).map(item => <NewsCard key={item.slug} article={item} />)}</div></div></section>
    <QuoteBlock />
  </main><Footer /><WhatsAppButton /></div>;
};
export default NewsArticle;
