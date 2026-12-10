import { t } from "@/lib/i18n";
import type { ReactNode } from "react";

interface PhotoBannerProps {
  image: string;
  alt: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}

const PhotoBanner = ({ image, alt, eyebrow, title, description, children }: PhotoBannerProps) => <section className="page-hero-frame isolate rounded-b-xl">
  <img src={image} alt={t(alt)} className="hero-photo-settle absolute inset-0 h-full w-full object-cover object-center" />
  <div className="absolute inset-0 bg-home-photo-overlay" />
  <div className="container relative mx-auto page-hero-content px-5 md:px-4">
    <p className="page-hero-eyebrow text-photo-foreground hero-reveal hero-reveal-1"><span className="h-0.5 w-8 shrink-0 bg-accent" />{t(eyebrow)}</p>
    <h1 className="page-hero-title text-photo-foreground hero-reveal hero-reveal-2">{t(title)}</h1>
    <p className="page-hero-lead text-photo-foreground hero-reveal hero-reveal-3">{t(description)}</p>
    {children && <div className="page-hero-actions hero-reveal hero-reveal-4">{t(children)}</div>}
  </div>
</section>;
export default PhotoBanner;
