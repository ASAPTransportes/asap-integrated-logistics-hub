# Project conventions

- Keep coverage, contact details and quote service options in `src/lib/company.ts` so every page uses the same business information.
- Render the shared QuoteBlock once at the end of each service page and home, with `#orcamento` as the destination for quote buttons.
- Keep service first sections photo-led without embedded forms so the title and the operation remain prominent.
- Reset scroll synchronously on pathname changes; honor hash destinations after route rendering so page links open at the top and quote links still reach the form.
- Keep blog articles in `src/lib/news.ts` and share their data between listing, home preview and article routes to prevent divergent content.
- Animate only routed main content on pathname changes and respect reduced motion so navigation feels gentle without moving the fixed header or changing anchor scroll behavior.
- Keep separate shared radius tokens for controls, cards and media so visual softening stays consistent without making small buttons pill-shaped.
- Use the shared QuoteBlock once immediately before the footer on all content pages; do not render secondary lead-capture forms.
- Store complete service editorial content in `src/lib/service-content.ts` and render each route through `ServiceEditorial` so hierarchy, metadata and related links remain consistent without changing the home layout.
- Preserve established transport paths and centralize terminal path mappings alongside service content to avoid accidental URL migrations.
- Keep preview pages noindex and build canonical references from the confirmed host in company data; client Helmet metadata is provisional, not server-rendered SEO.
- Label generated terminal media as illustrative and keep its asset mapping separate so approved operational photos can replace it without editorial changes.
- Keep uploaded service banners and editorial photo placements in `src/lib/service-photos.ts`, separate from service copy, so each photo batch updates only its intended page.
- Render mapped editorial service photos beside their text, alternating sides on desktop and stacking on mobile, so new photo batches reuse the established layout without changing pages that have no mapped photos.
- Keep infrastructure page photo mappings in `src/lib/infrastructure-photos.ts` and render items through `OperationalCard`, with the photo spanning the full card width at its own proportion above an icon-led title and text, so photos can be replaced without changing copy or layout.
- Keep partner brand marks in the same infrastructure mapping file and render them through `OperationalCard`'s padded logo slot, so artwork swaps never touch the block copy.
- Keep licensing authority logos and neutral regulatory descriptions in the infrastructure mapping, reusing the padded logo slot without asserting unverified license status or validity.
- Share photo-card interaction styles between operational and news cards; keep imagery unchanged and apply the same text-area colors on hover and keyboard focus, with reduced-motion support.
- Use the shared Sheet for mobile navigation with scrollable groups and a fixed contact area, so focus trapping, scroll locking and dismissal remain accessible on small screens.
- Keep vacancies and application-link generation in `src/lib/careers.ts`, using the recruitment contact from company data so vacancy rendering and email destinations remain consistent.
- Reuse service and terminal photo mappings in the shared service listing so home and services use the same operational imagery.
- Share photo-led institutional headers through `PhotoBanner`; reuse `HeroSection` for home and company so photo contrast and carousel behavior stay consistent.
- Keep news title typing isolated in `NewsTypewriter`, with a static accessible label and reduced-motion fallback so changing words never disrupt reading or layout.
- Keep fleet and facility counts in `src/lib/company.ts` and render them through `StatCounter`, which shows the final values until they enter view and skips the count-up when reduced motion is requested.
- Render the AEO qualification mark and its wording through the shared `AeoBlock` on home and infrastructure, keeping the mark on a light tile so its navy typography stays legible.
- Reuse `FleetStatsBar` on home and infrastructure and feed `LogoMarquee` from the license and partner logo maps in `src/lib/infrastructure-photos.ts`, keeping the marquee full-bleed with a reduced-motion fallback.
- Render `PortoBrasilBlock` right after the fleet counters on home and infrastructure, with coverage data from `src/lib/company.ts`.
- Keep mission, vision and values in `src/lib/company.ts`, rendered via shared `CompanyPillars` cards with the photo-card hover.- Page first sections use the shared `page-hero-*`, `hero-reveal` and photo overlay/foreground tokens in `src/index.css`, so titles align on every route and stay legible.
- Auto-deploy to KingHost on push to main via FTPS into `./`; destination already validated.
- Use one global QuoteDialog; acknowledge Brevo contact delivery and Cloud request storage before choices to prevent false success.
- Submit national phone numbers in Brevo SMS fields with the country code in SMS__COUNTRY_CODE only; validate quote fields inline before delivery so browser validation cannot silently block submission.

- Keep company history in a dedicated editorial data module and share CompanyMenu across institutional pages so the existing About URL remains stable.

- Keep driving reports and supplier proposals in separate Brevo forms (`driving-report.ts`, `supplier-form.ts`) with the supplied field names and acknowledgement checks, so each channel and quote delivery stay independent.

- Keep US English display translations in `src/lib/translations.en.json`, use `t` only for displayed text, and persist the site language through `LanguageProvider`; preserve Portuguese editorial source data, routes, form field names, numeric choices, and all blog article content so switching language never changes business data or delivery.

- Isolate quote operation validation and Cloud alerts from report and supplier delivery.
