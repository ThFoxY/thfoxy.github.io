// src/utils/content.ts
import { getCollection, getEntry, type CollectionEntry } from "astro:content"
import { t, type Lang } from "@/i18n/ui"
import { SITE } from "@/site.config"
import { formatDate } from "@/utils/formatDate"

type Post = CollectionEntry<"blog">
type Project = CollectionEntry<"projects">

const WORDS_PER_MINUTE = 200

// Entry ids look like "my-post/en": the folder name, then the language.
export function slugOf(entry: { id: string }) {
  return entry.id.slice(0, entry.id.lastIndexOf("/"))
}

function langOf(entry: { id: string }) {
  return entry.id.slice(entry.id.lastIndexOf("/") + 1)
}

function isVisible({ data }: { data: { draft: boolean } }) {
  return import.meta.env.DEV || !data.draft
}

// Keeps one version of each entry: the requested language if it exists,
// otherwise the default one.
function inLang<T extends { id: string }>(entries: T[], lang: Lang) {
  const bySlug = new Map<string, T>()
  for (const entry of entries) {
    const entryLang = langOf(entry)
    if (entryLang === lang || (entryLang === SITE.locale && !bySlug.has(slugOf(entry)))) {
      bySlug.set(slugOf(entry), entry)
    }
  }
  return [...bySlug.values()]
}

// Latest first.
export async function getPosts(lang: Lang = SITE.locale) {
  const posts = await getCollection("blog", isVisible)
  return inLang(posts, lang).sort(
    (a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf(),
  )
}

function lastActivity({ data }: Project) {
  return (data.endedAt ?? data.startedAt).valueOf()
}

// Ongoing projects first, then the most recently finished.
export async function getProjects(lang: Lang = SITE.locale) {
  const projects = await getCollection("projects", isVisible)
  return inLang(projects, lang).sort((a, b) => {
    const aOngoing = a.data.status === "in-progress"
    const bOngoing = b.data.status === "in-progress"
    if (aOngoing !== bOngoing) return aOngoing ? -1 : 1
    return lastActivity(b) - lastActivity(a)
  })
}

export async function getPage(slug: string, lang: Lang = SITE.locale) {
  const page =
    (await getEntry("pages", `${slug}/${lang}`)) ??
    (await getEntry("pages", `${slug}/${SITE.locale}`))
  if (!page) throw new Error(`No page in src/content/pages/${slug}`)
  return page
}

// `entries` must come from getPosts() or getProjects(), so latest first.
export function getAdjacent<T extends { id: string }>(
  entries: T[],
  entry: T,
): { newer?: T; older?: T } {
  const index = entries.findIndex((candidate) => slugOf(candidate) === slugOf(entry))
  return { newer: entries[index - 1], older: entries[index + 1] }
}

// Undefined when the post has no project, or when that project is a draft.
export async function getPostProject(post: Post, lang: Lang = SITE.locale) {
  const { project } = post.data
  if (!project) return undefined

  const allProjects = await getCollection("projects")
  if (!allProjects.some((entry) => slugOf(entry) === project)) {
    throw new Error(`"${slugOf(post)}" points to an unknown project: "${project}"`)
  }
  return (await getProjects(lang)).find((entry) => slugOf(entry) === project)
}

export async function getProjectPosts(project: Project, lang: Lang = SITE.locale) {
  return (await getPosts(lang)).filter((post) => post.data.project === slugOf(project))
}

// In minutes.
export function getReadingTime(entry: { body?: string }) {
  const words = entry.body?.trim().split(/\s+/).length ?? 0
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))
}

export function getEntryUrl(entry: Post | Project) {
  return `/${entry.collection}/${slugOf(entry)}`
}

export function getEntryImage(entry: Post | Project) {
  const [firstImage] = entry.data.images
  return entry.collection === "blog" ? (entry.data.cover ?? firstImage) : firstImage
}

// "Author1, Author2 and Author3"
export function getAuthors({ data }: Post | Project, lang: Lang = SITE.locale) {
  return new Intl.ListFormat(lang, { type: "conjunction" }).format(data.authors)
}

// "By Author1 and Author2", or "By Author1" if there's only one.
export function getByline(entry: Post | Project, lang: Lang = SITE.locale) {
  return `${t(lang, "post.by")} ${getAuthors(entry, lang)}`
}

// "2025 – 2026", or a single year when the project fits within one.
export function getProjectPeriod({ data }: Project, lang: Lang, style: "year" | "month" = "year") {
  const start = formatDate(data.startedAt, lang, style)
  const end = data.endedAt && formatDate(data.endedAt, lang, style)
  return end && end !== start ? `${start} – ${end}` : start
}

// The line under an entry's title in lists.
export function getEntryMeta(entry: Post | Project, lang: Lang = SITE.locale) {
  if (entry.collection === "blog") {
    const date = formatDate(entry.data.publishedAt, lang, "medium")
    return `${date} · ${getReadingTime(entry)} ${t(lang, "post.readingTime")}`
  }
  return `${getProjectPeriod(entry, lang)} · ${t(lang, `status.${entry.data.status}` as const)}`
}
