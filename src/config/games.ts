import type { Language } from "@/contexts/LanguageContext";

/** Central place for external URLs and SEO constants of the games section. */
export const SITE_URL = "https://julianboeckmann.de";
export const REFOMA_MANUAL_URL = "https://refoma-pro-handbook.boeckmann-business.workers.dev/";
export const REFOMA_PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=de.jbgames.refomapro";
export const GOAL_RUSH_URL = "https://goal-rush-idle.lovable.app/";

export const GAMES_PATH = "/games";
export const REFOMA_PATH = "/games/refoma-pro";
export const REFOMA_DE_PATH = "/de/games/refoma-pro";
export const GAMES_CANONICAL = `${SITE_URL}${GAMES_PATH}`;
export const REFOMA_CANONICAL = `${SITE_URL}${REFOMA_PATH}`;
export const REFOMA_DE_CANONICAL = `${SITE_URL}${REFOMA_DE_PATH}/`;

/** hreflang alternates for the bilingual REFOMA Pro product page. */
export const REFOMA_ALTERNATES = [
  { hreflang: "de", href: REFOMA_DE_CANONICAL },
  { hreflang: "en", href: REFOMA_CANONICAL },
  { hreflang: "x-default", href: REFOMA_CANONICAL },
];

const IMAGE_BASE = "/images/refoma-pro";

export type ScreenshotKey =
  | "heroMatchday"
  | "squad"
  | "contracts"
  | "stadium"
  | "finance"
  | "career"
  | "cup";

export interface ScreenshotAsset {
  webp: string;
  png: string;
  width: number;
  height: number;
}

export const REFOMA_IMAGES: Record<ScreenshotKey | "appIcon" | "featureGraphic", ScreenshotAsset> = {
  featureGraphic: {
    webp: `${IMAGE_BASE}/feature-graphic.webp`,
    png: `${IMAGE_BASE}/feature-graphic.png`,
    width: 1024,
    height: 500,
  },
  appIcon: {
    webp: `${IMAGE_BASE}/app-icon.webp`,
    png: `${IMAGE_BASE}/app-icon.png`,
    width: 512,
    height: 512,
  },
  heroMatchday: {
    webp: `${IMAGE_BASE}/hero-matchday.webp`,
    png: `${IMAGE_BASE}/hero-matchday.png`,
    width: 1280,
    height: 720,
  },
  squad: {
    webp: `${IMAGE_BASE}/squad.webp`,
    png: `${IMAGE_BASE}/squad.png`,
    width: 1280,
    height: 720,
  },
  contracts: {
    webp: `${IMAGE_BASE}/contracts.webp`,
    png: `${IMAGE_BASE}/contracts.png`,
    width: 1280,
    height: 720,
  },
  stadium: {
    webp: `${IMAGE_BASE}/stadium.webp`,
    png: `${IMAGE_BASE}/stadium.png`,
    width: 1280,
    height: 720,
  },
  finance: {
    webp: `${IMAGE_BASE}/finance.webp`,
    png: `${IMAGE_BASE}/finance.png`,
    width: 1280,
    height: 720,
  },
  career: {
    webp: `${IMAGE_BASE}/career.webp`,
    png: `${IMAGE_BASE}/career.png`,
    width: 1280,
    height: 720,
  },
  cup: {
    webp: `${IMAGE_BASE}/cup.webp`,
    png: `${IMAGE_BASE}/cup.png`,
    width: 1280,
    height: 720,
  },
};

export const REFOMA_OG_IMAGE = `${SITE_URL}${REFOMA_IMAGES.featureGraphic.png}`;
export const GAMES_OG_IMAGE = `${SITE_URL}${REFOMA_IMAGES.featureGraphic.png}`;

export type ContentLanguage = Language;
