import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, ExternalLink, Gamepad2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import { useLanguage } from "@/contexts/LanguageContext";
import { gamesContent, buildGamesJsonLd } from "@/content/gamesContent";
import {
  GAMES_CANONICAL,
  GAMES_OG_IMAGE,
  GOAL_RUSH_URL,
  REFOMA_IMAGES,
  REFOMA_PATH,
} from "@/config/games";

const Games = () => {
  const { language } = useLanguage();
  const content = gamesContent[language].games;
  const jsonLd = useMemo(() => buildGamesJsonLd(language), [language]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title={content.seo.title}
        description={content.seo.description}
        canonical={GAMES_CANONICAL}
        image={GAMES_OG_IMAGE}
        imageAlt={content.seo.imageAlt}
        imageWidth={REFOMA_IMAGES.featureGraphic.width}
        imageHeight={REFOMA_IMAGES.featureGraphic.height}
        language={language}
        jsonLd={jsonLd}
      />
      <Header />
      <main className="pt-28 md:pt-36 pb-20 md:pb-28 px-6">
        <div className="container mx-auto max-w-5xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-10 rounded-sm"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            {content.backToHome}
          </Link>

          <div className="max-w-3xl mb-12 md:mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-strong mb-4">
              {content.kicker}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-foreground mb-5">
              {content.h1}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {content.intro}
            </p>
          </div>

          <div className="space-y-6">
            {/* Featured: REFOMA Pro */}
            <Link
              to={REFOMA_PATH}
              className="group block border-2 border-foreground/80 bg-background transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_hsl(var(--foreground)/0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
            >
              <div className="grid md:grid-cols-[1.05fr_1fr] items-stretch">
                <div className="p-6 sm:p-8 md:p-10 flex flex-col">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-strong mb-5">
                    {content.featured.eyebrow}
                  </p>
                  <div className="flex items-center gap-4 mb-5">
                    <img
                      src={REFOMA_IMAGES.appIcon.webp}
                      alt={content.featured.iconAlt}
                      width={REFOMA_IMAGES.appIcon.width}
                      height={REFOMA_IMAGES.appIcon.height}
                      loading="eager"
                      decoding="async"
                      className="w-16 h-16 sm:w-20 sm:h-20 border border-foreground/20 bg-[#0f1626] object-contain shrink-0"
                    />
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium text-foreground group-hover:text-accent-strong transition-colors">
                      {content.featured.name}
                    </h2>
                  </div>
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
                    {content.featured.description}
                  </p>
                  <ul className="flex flex-wrap gap-2 mb-8" aria-label="Tags">
                    {content.featured.tags.map((tag) => (
                      <li
                        key={tag}
                        className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 border border-border bg-secondary/60 text-secondary-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-2 font-medium text-sm text-foreground group-hover:text-accent-strong transition-colors">
                    {content.featured.cta}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="flex items-center border-t md:border-t-0 md:border-l border-foreground/15 bg-[#0d1322] overflow-hidden">
                  <img
                    src={REFOMA_IMAGES.featureGraphic.webp}
                    alt={content.seo.imageAlt}
                    width={REFOMA_IMAGES.featureGraphic.width}
                    height={REFOMA_IMAGES.featureGraphic.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </Link>

            {/* Goal Rush */}
            <a
              href={GOAL_RUSH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 sm:p-8 md:p-10 border border-border bg-background hover:border-accent/60 hover:shadow-sm transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-6">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-secondary shrink-0 group-hover:bg-accent/10 transition-colors">
                  <Gamepad2
                    className="w-6 h-6 text-muted-foreground group-hover:text-accent-strong transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-2">
                    {content.goalRush.eyebrow}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h2 className="font-serif text-3xl font-medium text-foreground group-hover:text-accent-strong transition-colors">
                      {content.goalRush.name}
                    </h2>
                    <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 border border-accent/30 bg-accent/10 text-accent-strong">
                      {content.goalRush.status}
                    </span>
                  </div>
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-5">
                    {content.goalRush.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-foreground group-hover:text-accent-strong transition-colors">
                    {content.goalRush.linkLabel}
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="sr-only"> — {content.goalRush.externalNote}</span>
                </div>
              </div>
            </a>
          </div>

          <p className="mt-10 py-5 px-6 border border-dashed border-border text-center font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {content.more}
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Games;
