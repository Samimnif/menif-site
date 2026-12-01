// Interface strings (menus, buttons, footer). Page content lives in src/content/pages/.
export const languages = {
  fr: { name: 'Français', dir: 'ltr' },
  en: { name: 'English', dir: 'ltr' },
  ar: { name: 'العربية', dir: 'rtl' },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'fr';

export const ui = {
  fr: {
    'site.title': 'Famille Menif',
    'site.tagline': 'Héritage et histoire de la famille Menif',
    'nav.home': 'Accueil',
    'nav.history': 'Histoire',
    'nav.family': 'Famille',
    'nav.name': 'Le nom',
    'nav.menu': 'Menu',
    'lang.switch': 'Langue',
    'translation.missing': "Cette page n'est pas encore traduite en français.",
    'footer.text': 'Famille Menif',
    'home.eyebrow': 'Arabie · Andalousie · Sfax',
    'home.explore': 'Découvrir',
    'card.history': "De la péninsule Arabique à l'Andalousie, puis aux maîtres bâtisseurs de Sfax.",
    'card.family': "L'arbre généalogique de 1901, les membres et les branches de la famille.",
    'card.photos': 'Les monuments de Sfax bâtis et restaurés par les Menif.',
    'card.name': 'Le sens du nom dans les dictionnaires arabes, et les prénoms.',
    'translation.unreviewed': "Traduction de l'arabe, pas encore relue par la famille.",
    'translation.unreviewed.fr': 'Traduction du français, pas encore relue par la famille.',
    'translation.original.fr': 'Lire le texte original en français',
    'translation.original': 'Lire le texte original en arabe',
    'sources': 'Sources',
  },
  en: {
    'site.title': 'The Menif Family',
    'site.tagline': 'Heritage and history of the Menif family',
    'nav.home': 'Home',
    'nav.history': 'History',
    'nav.family': 'Family',
    'nav.name': 'The name',
    'nav.menu': 'Menu',
    'lang.switch': 'Language',
    'translation.missing': 'This page has not been translated into English yet.',
    'footer.text': 'The Menif Family',
    'home.eyebrow': 'Arabia · Al-Andalus · Sfax',
    'home.explore': 'Explore',
    'card.history': 'From the Arabian Peninsula to al-Andalus, then to the master builders of Sfax.',
    'card.family': 'The family tree of 1901, and the members and branches of the family.',
    'card.photos': 'The monuments of Sfax built and restored by the Menif.',
    'card.name': 'What the name means in the Arabic dictionaries, and first names.',
    'translation.unreviewed': 'Translated from Arabic; not yet reviewed by the family.',
    'translation.unreviewed.fr': 'Translated from French; not yet reviewed by the family.',
    'translation.original.fr': 'Read the original French text',
    'translation.original': 'Read the original Arabic text',
    'sources': 'Sources',
  },
  ar: {
    'site.title': 'آل المنيف',
    'site.tagline': 'تاريخ عائلة آل المنيف وتراثها',
    'nav.home': 'الرئيسية',
    'nav.history': 'التاريخ',
    'nav.family': 'العائلة',
    'nav.name': 'الاسم',
    'nav.menu': 'القائمة',
    'lang.switch': 'اللغة',
    'translation.missing': 'هذه الصفحة غير متوفرة بالعربية بعد.',
    'footer.text': 'آل المنيف',
    'home.eyebrow': 'الجزيرة العربية · الأندلس · صفاقس',
    'home.explore': 'اكتشف',
    'card.history': 'من الجزيرة العربية إلى الأندلس، ثم إلى معلمي البناء بصفاقس.',
    'card.family': 'شجرة النسب لسنة 1901، وأفراد العائلة وفروعها.',
    'card.photos': 'معالم صفاقس التي شيدها وجددها آل منيف.',
    'card.name': 'معنى اسم المنيف في المراجع اللغوية العربية.',
    'translation.unreviewed': 'ترجمة لم تتم مراجعتها بعد.',
    'translation.unreviewed.fr': 'ترجمة من الفرنسية لم تتم مراجعتها بعد.',
    'translation.original.fr': 'النص الأصلي بالفرنسية',
    'translation.original': 'النص الأصلي',
    'sources': 'المصادر',
  },
} satisfies Record<Lang, Record<string, string>>;

export type UIKey = keyof (typeof ui)['fr'];

export function t(lang: Lang, key: UIKey): string {
  return ui[lang][key] ?? ui[defaultLang][key];
}

// "fr/history" -> { lang: 'fr', slug: 'history' }
export function splitId(id: string) {
  const [lang, ...rest] = id.split('/');
  // Astro gives 'fr/index.md' the id 'fr', so an empty slug means the home page.
  return { lang: lang as Lang, slug: rest.join('/') || 'index' };
}
