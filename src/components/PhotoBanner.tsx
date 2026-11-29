import type { ReactNode } from "react";

interface PhotoBannerProps {
  image: string;
  alt: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}

const PhotoBanner = ({ image, alt, eyebrow, title, description, children }: PhotoBannerProps) => <section className="relative isolate overflow-hidden rounded-b-xl">
  <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover object-center" />
  <div className="absolute inset-0 bg-home-photo-overlay" />
  <div className="container relative mx-auto flex min-h-[350px] flex-col justify-center px-5 py-10 md:min-h-[480px] md:px-4 md:py-16">
    <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase text-photo-foreground"><span className="h-0.5 w-8 bg-accent" />{eyebrow}</p>
    <h1 className="mb-5 max-w-3xl text-3xl leading-tight text-photo-foreground sm:text-5xl md:text-6xl">{title}</h1>
    <p className="max-w-xl text-sm leading-relaxed text-photo-foreground md:text-lg">{description}</p>
    {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
  </div>
</section>;
export default PhotoBanner;