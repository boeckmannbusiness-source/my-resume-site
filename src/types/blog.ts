export interface BlogEntry {
  title: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  coverImage: string | null;
  author: string;
  category: string;
}

export interface BlogIndexItem {
  slug: string;
  entry: BlogEntry;
}

export interface BlogPostFrontmatter {
  title: string;
  excerpt?: string;
  publishedAt?: string | Date;
  updatedAt?: string | Date;
  author?: string;
  coverImage?: string | null;
  category?: string;
  seoTitle?: string;
  seoDescription?: string;
  draft?: boolean;
}
