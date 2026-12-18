import fs from 'node:fs';
import path from 'node:path';
import fm from 'front-matter';

const root = process.cwd();
const postsDir = path.join(root, 'src/content/posts');
const outFile = path.join(root, 'src/data/blog-index.json');

function pad(value) {
  return String(value).padStart(2, '0');
}

function toDateString(value) {
  if (!value) return '';
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) return '';
    // YAML dates are parsed as UTC midnight; use UTC to avoid a day shift in other timezones.
    return value.toISOString().slice(0, 10);
  }
  return String(value).slice(0, 10);
}

function readPosts() {
  if (!fs.existsSync(postsDir)) return [];

  return fs
    .readdirSync(postsDir, { withFileTypes: true })
    .filter((dir) => dir.isDirectory())
    .map((dir) => {
      // Keystatic writes `<slug>/index.mdoc` for `path: '.../*/'` with `format.contentField`.
      // Hand-written posts may use `<slug>/content.mdoc`; support both.
      const file = ['index.mdoc', 'content.mdoc']
        .map((name) => path.join(postsDir, dir.name, name))
        .find((candidate) => fs.existsSync(candidate));
      if (!file) return null;

      const raw = fs.readFileSync(file, 'utf8');
      const { attributes } = fm(raw);
      // Drafts stay in src/content/posts but are hidden from the public index.
      if (attributes.draft === true) return null;
      const publishedAt = toDateString(attributes.publishedAt);

      return {
        slug: dir.name,
        entry: {
          title: attributes.title ?? dir.name,
          excerpt: attributes.excerpt ?? '',
          publishedAt,
          updatedAt: toDateString(attributes.updatedAt ?? attributes.publishedAt) || publishedAt,
          coverImage: attributes.coverImage || null,
          author: attributes.author ?? '',
          category: attributes.category ?? '',
        },
      };
    })
    .filter(Boolean)
    .sort((a, b) => {
      if (a.entry.publishedAt === b.entry.publishedAt) {
        return a.slug.localeCompare(b.slug);
      }
      return a.entry.publishedAt < b.entry.publishedAt ? 1 : -1;
    });
}

const posts = readPosts();

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, `${JSON.stringify(posts, null, 2)}\n`, 'utf8');

console.log(`blog-index.json written: ${posts.length} post(s)`);
