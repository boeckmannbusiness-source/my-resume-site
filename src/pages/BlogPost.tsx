import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageToggle from '@/components/LanguageToggle';
import Footer from '@/components/Footer';
import { formatBlogDate, parseMarkdocPost } from '@/lib/blog';
import type { BlogPostFrontmatter } from '@/types/blog';

// Keystatic writes `<slug>/index.mdoc` for folder collections with `format.contentField`.
// `<slug>/content.mdoc` is supported as a fallback for hand-written posts.
const contentModules = import.meta.glob('/src/content/posts/*/content.mdoc', {
  query: '?raw',
  import: 'default',
});
const indexModules = import.meta.glob('/src/content/posts/*/index.mdoc', {
  query: '?raw',
  import: 'default',
});

function getPostLoader(slug: string | undefined) {
  if (!slug) return undefined;
  const content = contentModules[`/src/content/posts/${slug}/content.mdoc`] as
    | (() => Promise<string>)
    | undefined;
  const index = indexModules[`/src/content/posts/${slug}/index.mdoc`] as
    | (() => Promise<string>)
    | undefined;
  return index ?? content;
}

interface RenderedPost {
  attributes: BlogPostFrontmatter;
  html: string;
}

function setMetaDescription(content: string | undefined) {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  const previous = meta?.content;
  if (content) {
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = content;
  }
  return () => {
    if (meta && previous !== undefined) meta.content = previous;
  };
}

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, language } = useLanguage();
  const [post, setPost] = useState<RenderedPost | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'not-found'>('loading');

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');
    setPost(null);

    const loader = getPostLoader(slug);

    if (!loader) {
      setStatus('not-found');
      return;
    }

    loader()
      .then((raw) => {
        if (cancelled) return;
        const parsed = parseMarkdocPost(raw);
        if (parsed.attributes.draft === true) {
          setStatus('not-found');
          return;
        }
        setPost({ attributes: parsed.attributes, html: parsed.html });
        setStatus('ready');
      })
      .catch((error) => {
        console.error('Failed to load blog post', error);
        if (!cancelled) setStatus('not-found');
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    if (!post) return;
    const { title, seoTitle, excerpt, seoDescription } = post.attributes;
    const previousTitle = document.title;
    document.title = `${seoTitle || title} | Julian Böckmann`;
    const restoreMeta = setMetaDescription(seoDescription || excerpt);
    return () => {
      document.title = previousTitle;
      restoreMeta();
    };
  }, [post]);

  const renderHeader = () => (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-serif text-2xl font-semibold text-foreground">
          JB
        </Link>
        <div className="flex items-center gap-4">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            {t("blog.back")}
          </Link>
          <LanguageToggle />
        </div>
      </nav>
    </header>
  );

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-background">
        {renderHeader()}
        <main className="container mx-auto max-w-3xl px-6 pt-32 pb-20">
          <p className="text-muted-foreground">{t("blog.loading")}</p>
        </main>
      </div>
    );
  }

  if (status === 'not-found' || !post) {
    return (
      <div className="min-h-screen bg-background">
        {renderHeader()}
        <main className="container mx-auto max-w-3xl px-6 pt-32 pb-20 text-center">
          <h1 className="font-serif text-4xl font-semibold mb-4">{t("blog.notFound")}</h1>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:opacity-70 transition-opacity link-underline"
          >
            <ArrowLeft size={16} />
            {t("blog.back")}
          </Link>
        </main>
      </div>
    );
  }

  const { title, excerpt, publishedAt, author, coverImage, category } = post.attributes;

  return (
    <div className="min-h-screen bg-background">
      {renderHeader()}

      <main className="container mx-auto max-w-3xl px-6 pt-32 pb-20">
        <article>
          <div className="text-center mb-10">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs uppercase tracking-wider text-muted-foreground mb-4">
              {category && <span className="text-accent">{category}</span>}
              {publishedAt && <span>{formatBlogDate(publishedAt, language)}</span>}
              {author && <span>{author}</span>}
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4">
              {title}
            </h1>
            {excerpt && (
              <p className="text-lg text-muted-foreground leading-relaxed">{excerpt}</p>
            )}
          </div>

          {coverImage && (
            <img
              src={coverImage}
              alt={title}
              className="w-full rounded-lg border border-border mb-10 object-cover"
            />
          )}

          <div
            className="blog-prose prose prose-neutral max-w-none prose-headings:font-serif prose-headings:text-foreground prose-h2:text-3xl prose-h2:leading-snug prose-h3:text-xl prose-p:text-foreground/80 prose-li:text-foreground/80 prose-blockquote:text-foreground/80 prose-strong:text-foreground prose-a:font-medium prose-a:text-foreground prose-a:decoration-accent prose-a:underline-offset-4 prose-a:hover:text-accent"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />
        </article>

        <div className="mt-12 pt-8 border-t border-border">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:opacity-70 transition-opacity link-underline"
          >
            <ArrowLeft size={16} />
            {t("blog.back")}
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPost;
