import { Helmet } from "react-helmet-async";
import { Construction } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteBlock from "@/components/QuoteBlock";
import { Button } from "@/components/ui/button";
import { t } from "@/lib/i18n";

export default function Intranet() {
  return <div className="min-h-screen">
    <Helmet><title>{t("Intranet | ASAP Transportes")}</title><meta name="robots" content="noindex, nofollow" /></Helmet>
    <Header />
    <main className="page-header-offset">
      <section className="flex min-h-[65vh] items-center justify-center bg-muted px-4 py-20">
        <div className="max-w-xl text-center">
          <span className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Construction className="h-10 w-10" aria-hidden="true" /></span>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">{t("Intranet")}</p>
          <h1 className="mb-4 text-3xl font-bold md:text-5xl">{t("Página em construção")}</h1>
          <p className="mb-8 text-lg text-muted-foreground">{t("Estamos preparando a intranet da ASAP Transportes.")}</p>
          <Button asChild><Link to="/">{t("Voltar ao início")}</Link></Button>
        </div>
      </section>
      <QuoteBlock />
    </main>
    <Footer />
  </div>;
}