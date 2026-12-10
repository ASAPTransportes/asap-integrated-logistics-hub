import { t } from "@/lib/i18n";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface OperationalCardProps {
  title: string;
  description: string;
  photo?: { url: string; alt: string };
  logo?: { url: string; alt: string };
  icon: LucideIcon;
  emphasis?: boolean;
  children?: ReactNode;
}

const OperationalCard = ({ title, description, photo, logo, icon: Icon, children }: OperationalCardProps) => <div className="photo-card flex flex-1 flex-col">
  {logo && <div className="flex h-44 items-center justify-center bg-card px-6 py-5"><img src={logo.url} alt={t(logo.alt)} loading="lazy" className="max-h-full w-auto max-w-full object-contain" /></div>}
  {photo && <img src={photo.url} alt={t(photo.alt)} loading="lazy" className="block h-auto w-full" />}
  <div className="photo-card-body flex min-h-40 flex-1 flex-col bg-card p-5 text-card-foreground md:p-6">
    <div className="mb-4 flex items-start gap-3"><Icon className="mt-0.5 h-6 w-6 shrink-0 text-primary" /><h3 className="text-xl leading-snug text-primary">{t(title)}</h3></div>
    <p className="text-sm leading-relaxed text-muted-foreground">{t(description)}</p>
    {t(children)}
  </div>
</div>;
export default OperationalCard;