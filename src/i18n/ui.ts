// Interface copy, per language
export const ui = {
  fr: {
    "nav.primary": "Navigation principale",
    "nav.social": "Réseaux",
    "nav.blog": "Blog",
    "nav.projects": "Projets",
    "nav.about": "À propos",
    "nav.contact": "Contact",
    "nav.top": "Haut de page ↑",
    "theme.toggle": "Basculer entre le thème clair et le thème sombre",
    "home.about": "Qui suis-je",
    "home.aboutMore": "En savoir plus →",
    "home.posts": "Articles récents",
    "home.allPosts": "Tous les articles →",
    "home.projects": "Projets récents",
    "home.allProjects": "Tous les projets →",
    "home.contact": "Contact",
    "home.email": "E-mail",
    "blog.title": "Articles",
    "blog.description": "Tous mes articles, du plus récent au plus ancien.",
    "blog.empty": "Aucun article pour l’instant.",
    "projects.title": "Projets",
    "projects.description": "Les projets que j’ai réalisés, du plus récent au plus ancien.",
    "projects.empty": "Aucun projet pour l’instant.",
    "post.readingTime": "min de lecture",
    "post.updatedAt": "Mis à jour le",
    "post.by": "Par",
    "post.toc": "Sommaire",
    "post.project": "Projet associé :",
    "post.allPosts": "Tous les articles",
    "entryNav.label": "Navigation entre les articles",
    "entryNav.previous": "← Précédent",
    "entryNav.next": "Suivant →",
    "status.in-progress": "En cours",
    "status.finished": "Terminé",
    "status.archived": "Archivé",
    "notFound.title": "Cette page n’existe pas.",
    "notFound.text": "Le lien est peut-être cassé, ou la page a changé d’adresse.",
    "notFound.back": "← Retour à l’accueil",
    "notFound.pageTitle": "Page introuvable",
  },
} as const

export type Lang = keyof typeof ui
export type UiKey = keyof (typeof ui)["fr"]

export function t(lang: Lang, key: UiKey) {
  return ui[lang][key]
}
