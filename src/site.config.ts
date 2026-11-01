// Edit this file to re-label the entire site. Header, Footer, the homepage
// and SEO defaults all read from here instead of hardcoding copy.
export const SITE = {
  name: "David Melocco",
  email: "davidmel7562@gmail.com",
  tagline: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  description: "Blog de David Melocco, développeur : articles et projets.",
  social: [
    { label: "GitHub", href: "https://github.com/ThFoxY" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/david-melocco-4ba965341/" },
    { label: "CV", href: "https://thfoxy.github.io/cv/" },
  ],
  locale: "fr",
} as const

// `key` points at the label in src/i18n/ui.ts.
export const NAV_LINKS = [
  { key: "nav.blog", href: "/blog" },
  { key: "nav.projects", href: "/projects" },
  { key: "nav.about", href: "/about" },
] as const
