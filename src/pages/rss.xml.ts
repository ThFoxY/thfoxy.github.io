import rss from "@astrojs/rss"
import type { APIContext } from "astro"
import { SITE } from "@/site.config"
import { getEntryUrl, getPosts } from "@/utils/content"

export async function GET(context: APIContext) {
  const posts = await getPosts()
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site!,
    customData: `<language>${SITE.locale}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedAt,
      link: getEntryUrl(post),
    })),
  })
}
