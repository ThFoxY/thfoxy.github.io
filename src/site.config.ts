// Edit this file to re-label the entire site. Header, Footer, the homepage
// and SEO defaults all read from here instead of hardcoding copy.
export const SITE = {
  name: "John Doe",
  email: "johndoe@example.com",
  tagline: "I build things for the web, and I write about what I learn along the way.",
  bio: "This is the short introduction shown on the homepage. Use two or three sentences to say who you are, what you do and what people will find here.",
  description: "Portfolio and blog of John Doe",
  social: [
    { label: "GitHub", href: "https://github.com/your-username" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/your-username" },
    { label: "X", href: "https://x.com/your-username" },
  ],
  locale: "en",
} as const

// `key` points at the label in src/i18n/ui.ts.
export const NAV_LINKS = [
  { key: "nav.blog", href: "/blog" },
  { key: "nav.projects", href: "/projects" },
  { key: "nav.about", href: "/about" },
] as const
