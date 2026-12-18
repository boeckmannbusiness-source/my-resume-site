import { config, fields, collection } from '@keystatic/core';

export default config({
  storage: {
    kind: 'local',
  },
  collections: {
    posts: collection({
      label: 'Posts',
      slugField: 'title',
      path: 'src/content/posts/*/',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        excerpt: fields.text({ label: 'Excerpt', multiline: true }),
        publishedAt: fields.date({ label: 'Published At' }),
        author: fields.text({ label: 'Author' }),
        coverImage: fields.image({
          label: 'Cover Image',
          directory: 'public/images/blog',
          publicPath: '/images/blog/',
        }),
        content: fields.markdoc({ label: 'Content' }),
        // Text fields are optional by default in Keystatic (no `optional` option).
        seoTitle: fields.text({ label: 'SEO Title' }),
        seoDescription: fields.text({
          label: 'SEO Description',
          multiline: true,
        }),
        draft: fields.checkbox({
          label: 'Draft',
          description: 'Hide this post from /blog until it is ready to publish.',
        }),
      },
    }),
  },
});
