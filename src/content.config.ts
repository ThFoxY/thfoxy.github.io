import { defineCollection, type SchemaContext } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"

// Each entry is a folder holding one Markdown file per language, plus its images:
// src/content/blog/my-post/fr.md has the id "my-post/fr" and lives at /blog/my-post.
function localizedFolders(collection: string) {
  return glob({
    base: `./src/content/${collection}`,
    pattern: "*/{fr,en}.md",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  })
}

function picture(image: SchemaContext["image"]) {
  return z.object({ src: image(), alt: z.string().min(1) })
}

const page = z.object({
  title: z.string(),
  // Shown in lists, search results and link previews.
  description: z.string().max(160),
  updatedAt: z.coerce.date().optional(),
})

const article = page.extend({
  authors: z.array(z.string()).min(1),
  tags: z.array(z.string()).default([]),
  // Drafts only show up in `npm run dev`.
  draft: z.boolean().default(false),
})

const blog = defineCollection({
  loader: localizedFolders("blog"),
  schema: ({ image }) =>
    article.extend({
      publishedAt: z.coerce.date(),
      cover: picture(image).optional(),
      // Two or more make a carousel, shown instead of the cover.
      images: z.array(picture(image)).default([]),
      // Folder name of the project this article is about.
      project: z.string().optional(),
    }),
})

const projects = defineCollection({
  loader: localizedFolders("projects"),
  schema: ({ image }) =>
    article.extend({
      startedAt: z.coerce.date(),
      endedAt: z.coerce.date().optional(),
      status: z.enum(["in-progress", "finished", "archived"]),
      role: z.string().optional(),
      // One image is a plain header, two or more make a carousel.
      images: z.array(picture(image)).default([]),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    }),
})

// Standalone articles that stay out of /blog, such as /about.
const pages = defineCollection({
  loader: localizedFolders("pages"),
  schema: ({ image }) => page.extend({ cover: picture(image).optional() }),
})

export const collections = { blog, projects, pages }
