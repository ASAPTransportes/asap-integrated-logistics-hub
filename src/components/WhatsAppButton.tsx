import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/company";

const WhatsAppButton = () => {
  return (
    <div className="floating-contact fixed bottom-4 right-4 z-30 md:bottom-6 md:right-6">
      <Button
        type="button"
        variant="whatsapp"
        size="lg"
        asChild
        className="h-12 w-12 gap-2 rounded-full p-0 md:h-12 md:w-auto md:px-6 md:text-base"
      >
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Dúvidas e orçamentos pelo WhatsApp" title="Dúvidas e orçamentos pelo WhatsApp">
        <MessageCircle className="h-5 w-5 md:h-6 md:w-6" />
        <span className="hidden md:inline">Dúvidas e Orçamentos</span>
        </a>
      </Button>
    </div>
  );
};

export default WhatsAppButton;
