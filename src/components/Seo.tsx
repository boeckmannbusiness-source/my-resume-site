import { useEffect } from "react";

interface SeoProps {
  title: string;
  description: string;
  canonical: string;
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  language: "en" | "de";
  jsonLd?: object[];
  alternates?: Array<{ hreflang: string; href: string }>;
}

const upsertMeta = (attribute: "name" | "property", key: string, content: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
};

const HOME_HEAD = {
  title: "Julian Böckmann | Performance Marketing Leader",
  description:
    "Julian Böckmann - Growth-focused digital marketing leader with 10+ years experience in performance marketing, SEA, SEO, and ROAS optimization across the DACH region.",
  canonical: "https://julianboeckmann.de",
  ogDescription:
    "Growth-focused digital marketing leader with 10+ years experience driving measurable results across the DACH region.",
  defaultImage: "https://lovable.dev/opengraph-image-p98pqg.png",
};

const removeMeta = (attribute: "name" | "property", key: string) => {
  document.head.querySelector(`meta[${attribute}="${key}"]`)?.remove();
};

const restoreHomeHead = () => {
  document.title = HOME_HEAD.title;
  upsertMeta("name", "description", HOME_HEAD.description);
  upsertMeta("property", "og:title", HOME_HEAD.title);
  upsertMeta("property", "og:description", HOME_HEAD.ogDescription);
  upsertMeta("property", "og:type", "website");
  upsertMeta("property", "og:image", HOME_HEAD.defaultImage);
  upsertMeta("name", "twitter:card", "summary_large_image");
  upsertMeta("name", "twitter:title", HOME_HEAD.title);
  upsertMeta("name", "twitter:description", HOME_HEAD.ogDescription);
  upsertMeta("name", "twitter:image", HOME_HEAD.defaultImage);
  upsertCanonical(HOME_HEAD.canonical);

  ["og:url", "og:site_name", "og:locale", "og:image:alt", "og:image:width", "og:image:height"].forEach(
    (key) => removeMeta("property", key),
  );
  removeMeta("name", "twitter:image:alt");
  document.head
    .querySelectorAll('script[data-seo-jsonld="true"]')
    .forEach((node) => node.remove());
  document.head
    .querySelectorAll('link[data-seo-alternate="true"]')
    .forEach((node) => node.remove());
};

const upsertCanonical = (href: string) => {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
};

const Seo = ({
  title,
  description,
  canonical,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  language,
  jsonLd = [],
  alternates = [],
}: SeoProps) => {
  useEffect(() => {
    document.title = title;
    document.documentElement.lang = language;

    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:image", image);
    upsertMeta("property", "og:image:alt", imageAlt);
    upsertMeta("property", "og:site_name", "Julian Böckmann");
    upsertMeta("property", "og:locale", language === "de" ? "de_DE" : "en_US");
    if (imageWidth) upsertMeta("property", "og:image:width", String(imageWidth));
    if (imageHeight) upsertMeta("property", "og:image:height", String(imageHeight));

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", image);
    upsertMeta("name", "twitter:image:alt", imageAlt);

    upsertCanonical(canonical);

    document.head
      .querySelectorAll('script[data-seo-jsonld="true"]')
      .forEach((node) => node.remove());

    jsonLd.forEach((data) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.seoJsonld = "true";
      script.textContent = JSON.stringify(data);
      document.head.appendChild(script);
    });

    document.head
      .querySelectorAll('link[data-seo-alternate="true"]')
      .forEach((node) => node.remove());

    alternates.forEach((alternate) => {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = alternate.hreflang;
      link.href = alternate.href;
      link.dataset.seoAlternate = "true";
      document.head.appendChild(link);
    });
  }, [
    title,
    description,
    canonical,
    image,
    imageAlt,
    imageWidth,
    imageHeight,
    language,
    jsonLd,
    alternates,
  ]);

  useEffect(() => {
    return () => {
      restoreHomeHead();
    };
  }, []);

  return null;
};

export default Seo;
