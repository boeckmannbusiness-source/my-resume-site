import fm from 'front-matter';
import { renderMarkdoc } from './markdoc';
import type { BlogPostFrontmatter } from '@/types/blog';

export interface ParsedBlogPost {
  attributes: BlogPostFrontmatter;
  html: string;
}

/** Split a content.mdoc file into frontmatter and rendered HTML body. */
export function parseMarkdocPost(raw: string): ParsedBlogPost {
  const { attributes, body } = fm<BlogPostFrontmatter>(raw);
  return {
    attributes,
    html: renderMarkdoc(body),
  };
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

/** Normalize a date value (Date, ISO string, YYYY-MM-DD) to YYYY-MM-DD. */
export function toDateString(value: string | Date | undefined): string {
  if (!value) return '';
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) return '';
    // YAML dates are parsed as UTC midnight; use UTC to avoid a day shift in other timezones.
    return value.toISOString().slice(0, 10);
  }
  return String(value).slice(0, 10);
}

export function formatBlogDate(value: string | Date | undefined, language: string): string {
  const iso = toDateString(value);
  if (!iso) return '';
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(language === 'de' ? 'de-DE' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}
