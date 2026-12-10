import { t } from "@/lib/i18n";
import { insuranceLogos, licenseAuthorities } from "@/lib/infrastructure-photos";

export const credentialRollerLogos = [
  ...licenseAuthorities.map((item) => ({ id: item.id, url: item.logo.url, alt: item.logo.alt })),
  ...Object.entries(insuranceLogos).map(([id, logo]) => ({ id, url: logo.url, alt: logo.alt })),
];

const LogoMarquee = () => (
  <section
    aria-label={t("Certificações, seguro e rastreio")}
    className="w-full overflow-hidden border-y border-border/60 bg-muted py-8 md:py-10"
  >
    <div className="logo-marquee-track">
      <div className="logo-marquee-group flex shrink-0 items-center gap-4 pr-4 md:gap-6 md:pr-6" role="list">
        {credentialRollerLogos.map((logo) => (
          <div
            key={logo.id}
            role="listitem"
            className="flex h-20 w-40 shrink-0 items-center justify-center rounded-lg bg-card px-5 py-3 shadow-card md:h-24 md:w-48"
          >
            <img src={logo.url} alt={t(logo.alt)} loading="lazy" className="max-h-12 max-w-full object-contain md:max-h-14" />
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="logo-marquee-duplicate flex shrink-0 items-center gap-4 pr-4 md:gap-6 md:pr-6"
      >
        {credentialRollerLogos.map((logo) => (
          <div
            key={`${logo.id}-dup`}
            className="flex h-20 w-40 shrink-0 items-center justify-center rounded-lg bg-card px-5 py-3 shadow-card md:h-24 md:w-48"
          >
            <img src={logo.url} alt="" loading="lazy" className="max-h-12 max-w-full object-contain md:max-h-14" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default LogoMarquee;