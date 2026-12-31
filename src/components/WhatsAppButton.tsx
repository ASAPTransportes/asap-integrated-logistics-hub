import { t } from "@/lib/i18n";
import QuoteLink from "@/components/QuoteLink";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const WhatsAppButton = () => {
  return (
    <div className="floating-contact fixed bottom-4 right-4 z-30 md:bottom-6 md:right-6">
      <Button
        type="button"
        variant="cta"
        size="lg"
        asChild
        className="floating-contact-button h-12 gap-2 rounded-md px-4 text-sm md:px-6 md:text-base"
      >
        <QuoteLink aria-label={t("Faça um Orçamento")} title={t("Faça um Orçamento")}>
          <span>{t("Faça um Orçamento")}</span>
          <ArrowUpRight className="h-5 w-5" />
        </QuoteLink>
      </Button>
    </div>
  );
};

export default WhatsAppButton;
