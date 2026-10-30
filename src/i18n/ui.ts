// Interface copy, per language
export const ui = {
  fr: {
    'nav.primary': 'Navigation principale',
    'nav.social': 'Réseaux',
    'nav.about': 'À propos',
    'nav.contact': 'Contact',
    'nav.top': 'Haut de page ↑',
    'theme.toggle': 'Basculer entre le thème clair et le thème sombre',
    'home.about': 'Qui suis-je',
    'home.aboutMore': 'En savoir plus →',
    'home.contact': 'Contact',
    'home.email': 'E-mail',
    'notFound.title': 'Cette page n’existe pas.',
    'notFound.text': 'Le lien est peut-être cassé, ou la page a changé d’adresse.',
    'notFound.back': '← Retour à l’accueil',
    'notFound.pageTitle': 'Page introuvable',
  },
} as const;

export type Lang = keyof typeof ui;
export type UiKey = keyof (typeof ui)['fr'];

export function t(lang: Lang, key: UiKey) {
  return ui[lang][key];
}
