import { t } from "@/lib/i18n";
import { Mail, MapPin, Phone } from "lucide-react";
import { companyLocations } from "@/lib/company";

const contacts = [
  {
    icon: Phone,
    label: "Telefone",
    value: "(13) 3216-1600",
    detail: "",
    href: "tel:1332161600",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "comercial@asaptransportes.com.br",
    detail: "",
    href: "mailto:comercial@asaptransportes.com.br",
  },
  ...companyLocations.map(location => ({ icon: MapPin, label: location.title, value: location.address, detail: location.detail, href: location.mapsUrl })),
];

const QuoteBlock = (_props: { initialService?: string }) => {
  return (
    <section id="contato" className="bg-background py-12 md:py-16 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Contacts below */}
        <div className="grid grid-cols-1 gap-3 md:gap-4 lg:grid-cols-4">
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith("http") ? "_blank" : undefined}
              rel={contact.href.startsWith("http") ? t("noopener noreferrer") : undefined}
              className="flex items-center gap-3 rounded-lg bg-muted p-3 transition-colors hover:bg-muted/80 md:p-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <contact.icon className="h-4 w-4 md:h-5 md:w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-muted-foreground">
                  {t(contact.label)}
                </span>
                <span className="block break-words text-sm font-semibold text-foreground md:text-base">
                  {t(contact.value)}
                </span>
                {contact.detail && (
                  <span className="block text-xs text-muted-foreground">
                    {t(contact.detail)}
                  </span>
                )}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuoteBlock;
