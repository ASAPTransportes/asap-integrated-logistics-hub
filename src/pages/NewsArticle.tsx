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
    <article>
      <div className="container mx-auto px-4 pb-8 pt-8 md:pt-12">
        <Button variant="ghost" className="mb-7 px-0 hover:bg-transparent" asChild><Link to="/noticias"><ArrowLeft />Todas as publicações</Link></Button>
        <div className="max-w-4xl"><p className="mb-4 text-sm font-semibold text-muted-foreground">{article.category}</p><h1 className="mb-5 text-3xl leading-tight md:text-5xl">{article.title}</h1><p className="mb-6 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-xl">{article.excerpt}</p><div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground"><span>Por ASAP Transportes</span><time dateTime={article.date}>{formatArticleDate(article.date)}</time><span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{article.readingMinutes} min de leitura</span></div></div>
      </div>
      <div className="container mx-auto px-4"><img src={article.image} alt={article.imageAlt} className="max-h-[620px] w-full rounded-lg object-contain" /></div>
      <div className="mx-auto max-w-3xl space-y-9 px-4 py-10 md:py-16">{article.sections.map(section => <section key={section.title}><h2 className="mb-4 text-2xl">{section.title}</h2><div className="space-y-4">{section.paragraphs.map(paragraph => <p key={paragraph} className="text-base leading-8 text-muted-foreground">{paragraph}</p>)}</div></section>)}<Button variant="outline" asChild><Link to="/noticias"><ArrowLeft />Voltar às publicações</Link></Button></div>
    </article>
    <section className="bg-muted py-12"><div className="container mx-auto px-4"><h2 className="mb-7 text-2xl">Outras leituras</h2><div className="grid gap-6 md:grid-cols-2">{articles.filter(item => item.slug !== slug).map(item => <NewsCard key={item.slug} article={item} />)}</div></div></section>
    <QuoteBlock />
  </main><Footer /><WhatsAppButton /></div>;
};
export default NewsArticle;
