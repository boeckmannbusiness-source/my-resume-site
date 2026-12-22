import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeftRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Landmark,
  Newspaper,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import ScreenshotGallery from "@/components/games/ScreenshotGallery";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  buildRefomaJsonLd,
  gamesContent,
  type FeatureIconKey,
} from "@/content/gamesContent";
import {
  GAMES_PATH,
  REFOMA_ALTERNATES,
  REFOMA_CANONICAL,
  REFOMA_DE_CANONICAL,
  REFOMA_IMAGES,
  REFOMA_MANUAL_URL,
  REFOMA_OG_IMAGE,
  REFOMA_PLAY_STORE_URL,
} from "@/config/games";

const featureIcons: Record<FeatureIconKey, typeof Trophy> = {
  trophy: Trophy,
  users: Users,
  transfers: ArrowLeftRight,
  sparkles: Sparkles,
  landmark: Landmark,
  newspaper: Newspaper,
};

const RefomaPro = () => {
  const { language } = useLanguage();
  const content = gamesContent[language].refoma;
  const jsonLd = useMemo(() => buildRefomaJsonLd(language), [language]);
  const canonical = language === "de" ? REFOMA_DE_CANONICAL : REFOMA_CANONICAL;
  const isDe = language === "de";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={content.seo.title}
        description={content.seo.description}
        canonical={canonical}
        image={REFOMA_OG_IMAGE}
        imageAlt={content.seo.imageAlt}
        imageWidth={REFOMA_IMAGES.featureGraphic.width}
        imageHeight={REFOMA_IMAGES.featureGraphic.height}
        language={language}
        jsonLd={jsonLd}
        alternates={REFOMA_ALTERNATES}
      />
      <Header />

      <main className="pt-24 md:pt-28">
        <div className="container mx-auto max-w-6xl px-6">
          {/* Breadcrumb */}
          <nav aria-label={isDe ? "Brotkrümelnavigation" : "Breadcrumb"}>
            <ol className="flex flex-wrap items-center gap-2 py-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-foreground transition-colors">
                  {content.breadcrumb.home}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>
                <Link to={GAMES_PATH} className="hover:text-foreground transition-colors">
                  {content.breadcrumb.games}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="text-foreground">
                {content.breadcrumb.current}
              </li>
            </ol>
          </nav>

          {/* 1. Hero */}
          <section aria-labelledby="refoma-hero-heading" className="pb-12 md:pb-16">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.12fr] lg:gap-14">
              <div>
                <ul className="mb-6 flex flex-wrap gap-2" aria-label={isDe ? "Status" : "Status"}>
                  {content.hero.badges.map((badge, index) => (
                    <li
                      key={badge}
                      className={
                        index === 0
                          ? "border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-accent-strong"
                          : "border border-border bg-secondary/70 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-secondary-foreground"
                      }
                    >
                      {badge}
                    </li>
                  ))}
                </ul>

                <h1
                  id="refoma-hero-heading"
                  className="mb-5 font-serif text-4xl font-medium leading-[1.05] text-foreground sm:text-5xl lg:text-[3.35rem]"
                >
                  {content.hero.h1}
                </h1>

                <p className="mb-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  {content.hero.subline}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    asChild
                    size="lg"
                    className="rounded-none bg-foreground px-6 text-background hover:bg-foreground/90"
                  >
                    <a
                      href={REFOMA_MANUAL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <BookOpen aria-hidden="true" />
                      {content.hero.manualCta}
                    </a>
                  </Button>

                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="rounded-none border-foreground/40 bg-background px-5 text-foreground hover:bg-secondary hover:text-foreground"
                  >
                    <a
                      href={REFOMA_PLAY_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink aria-hidden="true" />
                      {content.hero.storeCta}
                    </a>
                  </Button>

                  <span className="inline-flex items-center gap-2 border border-border bg-secondary/60 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/85">
                    <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                    {content.hero.statusPill}
                  </span>
                </div>
              </div>

              <figure className="min-w-0">
                <div className="border border-foreground/20 bg-secondary/50 p-2 sm:p-3">
                  <div className="border border-foreground/15 bg-[#0d1322]">
                    <img
                      src={REFOMA_IMAGES.heroMatchday.webp}
                      alt={content.hero.screenshotAlt}
                      width={REFOMA_IMAGES.heroMatchday.width}
                      height={REFOMA_IMAGES.heroMatchday.height}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="block h-auto w-full"
                    />
                  </div>
                </div>
                <figcaption className="mt-2 text-right font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  REFOMA Pro · {isDe ? "Spieltag" : "Matchday"}
                </figcaption>
              </figure>
            </div>

            {/* Compact facts row */}
            <ul className="mt-12 grid grid-cols-2 gap-px border border-border bg-border md:mt-16 md:grid-cols-4">
              {content.hero.facts.map((fact) => (
                <li
                  key={fact}
                  className="bg-background px-3 py-4 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/85 sm:text-xs"
                >
                  {fact}
                </li>
              ))}
            </ul>
          </section>

          {/* 2. Features */}
          <section
            aria-labelledby="refoma-features-heading"
            className="border-t border-border py-16 md:py-20"
          >
            <div className="mb-10 max-w-2xl">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-accent-strong">
                {content.features.kicker}
              </p>
              <h2
                id="refoma-features-heading"
                className="font-serif text-3xl font-medium text-foreground md:text-4xl"
              >
                {content.features.title}
              </h2>
            </div>

            <div className="grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
              {content.features.items.map((feature) => {
                const Icon = featureIcons[feature.icon];
                return (
                  <article key={feature.title} className="bg-background p-6 md:p-7">
                    <div className="mb-5 flex h-10 w-10 items-center justify-center border border-border bg-secondary/60">
                      <Icon className="h-5 w-5 text-accent-strong" aria-hidden="true" />
                    </div>
                    <h3 className="mb-2 font-serif text-xl font-medium text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 3. Game worlds */}
          <section
            aria-labelledby="refoma-worlds-heading"
            className="border-t border-border py-16 md:py-20"
          >
            <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
              <div>
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-accent-strong">
                  {content.worlds.kicker}
                </p>
                <h2
                  id="refoma-worlds-heading"
                  className="mb-5 font-serif text-3xl font-medium text-foreground md:text-4xl"
                >
                  {content.worlds.title}
                </h2>
                <p className="mb-6 text-base leading-relaxed text-muted-foreground">
                  {content.worlds.intro}
                </p>
                <p className="border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted-foreground">
                  {content.worlds.disclaimer}
                </p>
              </div>

              <div className="games-grid-bg border border-border p-4 sm:p-5">
                <ol className="grid gap-2">
                  {content.worlds.regions.map((region, index) => (
                    <li
                      key={region}
                      className="flex items-center gap-4 border border-border bg-background px-4 py-4"
                    >
                      <span
                        className="font-mono text-xs tracking-[0.14em] text-accent-strong"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-sm uppercase tracking-[0.12em] text-foreground">
                        {region}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* 4. Gallery */}
          <section
            aria-labelledby="refoma-gallery-heading"
            className="border-t border-border py-16 md:py-20"
          >
            <div className="mb-10 max-w-2xl">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-accent-strong">
                {content.gallery.kicker}
              </p>
              <h2
                id="refoma-gallery-heading"
                className="mb-4 font-serif text-3xl font-medium text-foreground md:text-4xl"
              >
                {content.gallery.title}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {content.gallery.intro}
              </p>
            </div>
            <ScreenshotGallery gallery={content.gallery} />
          </section>

          {/* 5. How it plays */}
          <section
            aria-labelledby="refoma-how-heading"
            className="border-t border-border py-16 md:py-20"
          >
            <div className="mb-10 max-w-2xl">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-accent-strong">
                {content.howItPlays.kicker}
              </p>
              <h2
                id="refoma-how-heading"
                className="font-serif text-3xl font-medium text-foreground md:text-4xl"
              >
                {content.howItPlays.title}
              </h2>
            </div>

            <ol className="grid gap-8 md:grid-cols-3 md:gap-6">
              {content.howItPlays.steps.map((step, index) => (
                <li key={step.title} className="border-t-2 border-foreground/75 pt-5">
                  <span
                    className="mb-4 block font-mono text-xs uppercase tracking-[0.2em] text-accent-strong"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mb-3 font-serif text-xl font-medium leading-snug text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* 6. FAQ */}
          <section
            aria-labelledby="refoma-faq-heading"
            className="border-t border-border py-16 md:py-20"
          >
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
              <div>
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-accent-strong">
                  {content.faq.kicker}
                </p>
                <h2
                  id="refoma-faq-heading"
                  className="font-serif text-3xl font-medium text-foreground md:text-4xl"
                >
                  {content.faq.title}
                </h2>
              </div>

              <div className="border-t border-border">
                {content.faq.items.map((item, index) => (
                  <details
                    key={item.question}
                    open={index === 0}
                    className="group border-b border-border"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left font-serif text-lg font-medium text-foreground transition-colors hover:text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 md:text-xl [&::-webkit-details-marker]:hidden">
                      <span>{item.question}</span>
                      <ChevronDown
                        className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="pb-5 pr-6 text-sm leading-relaxed text-muted-foreground md:text-base">
                      <p>
                        {item.answerBefore}
                        {item.linkLabel && (
                          <>
                            <a
                              href={REFOMA_MANUAL_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-foreground underline decoration-accent underline-offset-4 transition-colors hover:text-accent-strong"
                            >
                              {item.linkLabel}
                            </a>
                            {item.answerAfter}
                          </>
                        )}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Closing CTA */}
          <section
            aria-labelledby="refoma-cta-heading"
            className="mb-20 border-2 border-foreground/80 bg-primary px-6 py-10 text-primary-foreground sm:px-10 md:mb-28 md:py-12"
          >
            <div className="max-w-2xl">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-accent">
                {content.cta.kicker}
              </p>
              <h2
                id="refoma-cta-heading"
                className="mb-4 font-serif text-3xl font-medium md:text-4xl"
              >
                {content.cta.title}
              </h2>
              <p className="mb-7 text-base leading-relaxed text-primary-foreground/80">
                {content.cta.text}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  asChild
                  size="lg"
                  className="rounded-none bg-background px-6 text-foreground hover:bg-background/90"
                >
                  <a
                    href={REFOMA_MANUAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <BookOpen aria-hidden="true" />
                    {content.cta.manualCta}
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-none border-primary-foreground/35 bg-transparent px-5 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                >
                  <a
                    href={REFOMA_PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink aria-hidden="true" />
                    {content.cta.storeCta}
                  </a>
                </Button>
                <span className="inline-flex items-center gap-2 border border-primary-foreground/25 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-primary-foreground/85">
                  <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                  {content.cta.status}
                </span>
              </div>
            </div>
          </section>

          <div className="mb-10">
            <Link
              to={
                isDe
                  ? "/blog/refoma-pro-retro-fussballmanager"
                  : "/blog/refoma-pro-retro-soccer-manager"
              }
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:opacity-70 transition-opacity link-underline"
            >
              {isDe ? "Blogartikel lesen" : "Read the blog post"} →
            </Link>
          </div>

          {!isDe && (
            <div className="mb-10 flex flex-wrap items-center justify-end gap-4">
              <a
                href="https://bentavo.com/app/android/de.jbgames.refomapro/refoma-pro-soccer-manager"
                target="_blank"
                rel="noopener"
              >
                <img
                  src="https://bentavo.com/badge/android/de.jbgames.refomapro.svg"
                  alt="No subscription — on Bentavo"
                  width={200}
                  height={54}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-[200px] max-w-full opacity-80 transition-opacity hover:opacity-100"
                />
              </a>
              <a
                href="https://imho.run/mobile"
                target="_blank"
                rel="noopener"
              >
                <img
                  src="https://imho.run/badges/fair-mobile-light.svg"
                  alt="Fair Mobile (No Ads) - imho.run"
                  width={212}
                  height={52}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-[212px] max-w-full opacity-80 transition-opacity hover:opacity-100"
                />
              </a>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RefomaPro;
