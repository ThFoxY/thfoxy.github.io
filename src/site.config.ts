// Edit this file to re-label the entire site. Header, Footer, the homepage
// and SEO defaults all read from here instead of hardcoding copy.
export const SITE = {
  name: "David Melocco",
  email: "davidmel7562@gmail.com",
  tagline:
    "J'écris lorsque j'en ai envie, je supervise du code quand j'en ai besoin, et je partage lorsque je le sens.",
  bio: "Pendant deux ans, j'ai renoncé à l'intelligence artificielle pour apprendre par moi-même. Aujourd'hui, je l'utilise au quotidien. Résultat : je réponds à bien plus de besoins personnels et professionnels que je ne l'aurais cru possible. À 20 ans, voici mon histoire en tant qu'étudiant-développeur qui écrit de temps en temps.",
  description:
    "Portfolio & blog de David Melocco, étudiant-développeur et rédacteur de temps en temps.",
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
