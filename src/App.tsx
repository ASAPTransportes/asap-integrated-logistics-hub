import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Intranet from "./pages/Intranet";
import Admin from "./pages/Admin";
import Services from "./pages/Services";
import Infrastructure from "./pages/Infrastructure";
import News from "./pages/News";
import NewsArticle from "./pages/NewsArticle";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import CompanyHistory from "./pages/CompanyHistory";
import ContactChannel from "./pages/ContactChannel";
import Company from "./pages/Company";
import ScrollToTop from "./components/ScrollToTop";
import { HelmetProvider } from "react-helmet-async";
import ServiceEditorial from "./pages/ServiceEditorial";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import CookieConsent from "./components/CookieConsent";
import QuoteDialog from "./components/QuoteDialog";
import { serviceContent } from "./lib/service-content";
import LanguageProvider, { useLanguage } from "./components/LanguageProvider";

// Service Pages

const queryClient = new QueryClient();

const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const { pathname } = useLocation();
  return <div key={pathname} className="page-transition">{children}</div>;
};

const AppContent = () => {
  useLanguage();
  return (
  <HelmetProvider>
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <CookieConsent />
        <QuoteDialog />
        <PageTransition><Routes>
          <Route path="/" element={<Index />} />

          {/* Institutional pages */}
          <Route path="/intranet" element={<Intranet />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/rh" element={<Admin hrOnly />} />
          <Route path="/servicos" element={<Services />} />
          <Route path="/infraestrutura" element={<Infrastructure />} />
          <Route path="/carreiras" element={<Careers />} />
          <Route path="/contato" element={<Contact />} />
          <Route path="/politica-de-privacidade" element={<PrivacyPolicy />} />
          <Route path="/a-empresa" element={<Company />} />
          <Route path="/a-empresa/nossa-historia" element={<CompanyHistory />} />
          <Route path="/como-estou-dirigindo" element={<ContactChannel key="driving" kind="driving" />} />
          <Route path="/seja-um-fornecedor" element={<ContactChannel key="supplier" kind="supplier" />} />
          <Route path="/noticias" element={<News />} />
          <Route path="/noticias/:slug" element={<NewsArticle />} />

          {/* Service Pages */}
          {serviceContent.map(service => <Route key={service.id} path={service.path} element={<ServiceEditorial serviceId={service.id} />} />)}

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes></PageTransition>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </HelmetProvider>
  );
};

const App = () => <LanguageProvider><AppContent /></LanguageProvider>;

export default App;
