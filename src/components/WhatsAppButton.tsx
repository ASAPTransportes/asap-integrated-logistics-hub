import { t } from "@/lib/i18n";
import QuoteLink from "@/components/QuoteLink";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const WhatsAppButton = () => {
  return (
    <div className="floating-contact fixed bottom-4 right-4 z-30 md:bottom-6 md:right-6">
      <Button
        type="button"
        variant="whatsapp"
        size="lg"
        asChild
        className="floating-contact-button h-12 w-12 gap-2 rounded-full p-0 md:h-12 md:w-auto md:rounded-md md:px-6 md:text-base"
      >
        <QuoteLink aria-label={t("Dúvidas e orçamentos")} title={t("Dúvidas e orçamentos")}>
        <MessageCircle className="h-5 w-5 md:h-6 md:w-6" />
         <span className="floating-contact-label hidden md:grid" aria-hidden="true">
           <span className="floating-contact-word">{t("Orçamentos")}</span>
           <span className="floating-contact-word floating-contact-word-next">{t("Dúvidas")}</span>
         </span>
        </QuoteLink>
      </Button>
    </div>
  );
};

export default WhatsAppButton;
