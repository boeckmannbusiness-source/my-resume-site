import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageToggle from '@/components/LanguageToggle';
import Footer from '@/components/Footer';
import { formatBlogDate } from '@/lib/blog';
import type { BlogIndexItem } from '@/types/blog';
import blogIndexData from '@/data/blog-index.json';

const posts = blogIndexData as BlogIndexItem[];

const Blog = () => {
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="font-serif text-2xl font-semibold text-foreground">
            JB
          </Link>
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft size={16} />
              {t("impressum.back")}
            </Link>
            <LanguageToggle />
          </div>
        </nav>
      </header>

      <main className="container mx-auto max-w-4xl px-6 pt-32 pb-20">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-accent mb-4">
            {t("blog.label")}
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-semibold text-foreground mb-6">
            {t("blog.title")}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t("blog.intro")}
          </p>
        </div>

        {posts.length === 0 ? (
          <p className="text-center text-muted-foreground">{t("blog.empty")}</p>
        ) : (
          <div className="space-y-8">
            {posts.map(({ slug, entry }) => (
              <article
                key={slug}
                className="rounded-lg border border-border bg-card overflow-hidden"
              >
                <div className="flex flex-col sm:flex-row">
                  {entry.coverImage && (
                    <Link to={`/blog/${slug}`} className="sm:w-56 shrink-0">
                      <img
                        src={entry.coverImage}
                        alt={entry.title}
                        className="h-48 sm:h-full w-full object-cover"
                        loading="lazy"
                      />
                    </Link>
                  )}
                  <div className="flex-1 p-6 md:p-8">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-wider text-muted-foreground mb-3">
                      {entry.category && <span className="text-accent">{entry.category}</span>}
                      {entry.publishedAt && (
                        <span>{formatBlogDate(entry.publishedAt, language)}</span>
                      )}
                      {entry.author && <span>{entry.author}</span>}
                    </div>
                    <h2 className="font-serif text-2xl md:text-3xl font-medium text-foreground mb-3">
                      <Link to={`/blog/${slug}`} className="hover:opacity-70 transition-opacity">
                        {entry.title}
                      </Link>
                    </h2>
                    {entry.excerpt && (
                      <p className="text-muted-foreground leading-relaxed mb-4">{entry.excerpt}</p>
                    )}
                    <Link
                      to={`/blog/${slug}`}
                      className="text-sm font-medium text-foreground hover:opacity-70 transition-opacity link-underline"
                    >
                      {t("blog.readMore")} →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:opacity-70 transition-opacity link-underline"
          >
            <ArrowLeft size={16} />
            {t("impressum.back")}
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
