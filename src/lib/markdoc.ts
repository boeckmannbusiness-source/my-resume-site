import Markdoc, { type Config } from '@markdoc/markdoc';

/**
 * Markdoc config for blog posts written in Keystatic.
 * Custom tags are rendered with the HTML renderer, so `render` must be a
 * native element name. Styling lives in `src/index.css` (.product-callout).
 */
export const markdocConfig: Config = {
  tags: {
    product: {
      render: 'aside',
      selfClosing: true,
      attributes: {
        keyword: { type: String, required: true },
        label: { type: String },
        class: { type: String, default: 'product-callout' },
      },
    },
  },
};

const KNOWN_TAGS = new Set(Object.keys(markdocConfig.tags ?? {}));

// Matches legacy HTML-comment tag syntax, e.g. <!--product keyword="x" label="y" -->
const LEGACY_TAG_PATTERN = /<!--\s*([a-z][\w-]*)((?:\s+[\w-]+="[^"]*")*)\s*\/?-->/g;

/** Convert known HTML-comment tags (<!--product ...-->) into Markdoc tag syntax. */
export function normalizeLegacyTags(source: string): string {
  return source.replace(LEGACY_TAG_PATTERN, (match, name: string, attributes: string) => {
    if (!KNOWN_TAGS.has(name)) return match;
    return `{% ${name}${attributes} /%}`;
  });
}

/** Parse a Markdoc body and render it to an HTML string. */
export function renderMarkdoc(source: string): string {
  const ast = Markdoc.parse(normalizeLegacyTags(source));
  const content = Markdoc.transform(ast, markdocConfig);
  return Markdoc.renderers.html(content);
}
