import type { Category } from '@/lib/types'

export const LOCALES = ['es', 'en', 'fr'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'es'
export const LOCALE_COOKIE = 'kdb_locale'

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (LOCALES as readonly string[]).includes(value)
}

interface CategoryText {
  label: string
  tagline: string
  // Off-White-style quoted hangtag shown on the piece detail page image —
  // e.g. "ONE OF ONE", "HANDMADE". Short, all-caps, no punctuation; the
  // component that renders it adds the quote marks and rotation.
  tag: string
}

interface Discipline {
  number: string
  title: string
  description: string
}

export interface Dictionary {
  nav: {
    about: string
    contact: string
  }
  categories: Record<Category, CategoryText>
  home: {
    viewAll: string
    aboutTeaser: {
      eyebrow: string
      headingPlain: string
      headingItalic: string
      body: string
      cta: string
    }
  }
  categoryPage: {
    comingSoon: string
  }
  piece: {
    backTo: string
    pieceLabel: string
    materialsLabel: string
    inquire: string
    moreFromSeries: string
  }
  about: {
    eyebrow: string
    intro: [string, string, string]
    disciplines: [Discipline, Discipline, Discipline, Discipline, Discipline]
    locationLabel: string
    quote: string
    manifestoLabel: string
  }
  contact: {
    title: string
    subtitle: string
    whatsapp: string
    instagram: string
    email: string
    footerNote: string
  }
  inquiryOverlay: {
    title: string
    whatsapp: string
    instagram: string
    email: string
  }
  footer: {
    location: string
    copyright: string
    // "c/o KID DREAMS BIG" — Virgil Abloh/Off-White signature device, kept
    // untranslated in every locale on purpose (like the hero manifesto).
    credit: string
  }
}

// NOTE: the hero manifesto ("DESIGNED FOR THOSE WHO REFUSE TO DREAM SMALL")
// and the matching end-mark/footer tagline are the brand's slogan, kept in
// English in every locale on purpose — same reason a logo doesn't get
// translated. Everything else below is fully localized.

const es: Dictionary = {
  nav: { about: 'SOBRE MÍ', contact: 'CONTACTO' },
  categories: {
    designed: { label: 'ROPA DISEÑADA', tagline: 'Piezas originales, diseñadas de cero.', tag: 'DISEÑO ORIGINAL' },
    treated: { label: 'ROPA TRATADA', tagline: 'Prendas intervenidas y transformadas a mano.', tag: 'PIEZA INTERVENIDA' },
    paintings: { label: 'CUADROS', tagline: 'Obras sobre tela.', tag: 'OBRA ÚNICA' },
    jewelry: { label: 'JOYERÍA', tagline: 'Anillos y piezas hechas a mano.', tag: 'HECHO A MANO' },
    objects: { label: 'OBJETOS', tagline: 'Objetos y textiles para el hogar.', tag: 'PIEZA ÚNICA' },
  },
  home: {
    viewAll: 'VER TODO →',
    aboutTeaser: {
      eyebrow: 'SOBRE MÍ',
      headingPlain: 'Ropa, cuadros, joyería —',
      headingItalic: 'todo del mismo lugar.',
      body: 'Cada pieza de este portfolio sale del mismo taller: prendas diseñadas de cero, ropa intervenida a mano, cuadros y joyería. Un solo criterio detrás de todo.',
      cta: 'CONOCER MÁS →',
    },
  },
  categoryPage: { comingSoon: 'Próximamente.' },
  piece: {
    backTo: 'VOLVER A',
    pieceLabel: 'PIEZA',
    materialsLabel: 'TÉCNICA / MATERIALES',
    inquire: 'CONSULTAR',
    moreFromSeries: 'MÁS DE ESTA SERIE',
  },
  about: {
    eyebrow: 'SOBRE MÍ',
    intro: [
      'Este portfolio reúne todo lo que hago con las manos: ropa diseñada de cero, prendas intervenidas y recuperadas, cuadros, y joyería. Distintos materiales, un mismo criterio detrás.',
      'Empecé por la ropa — cortando, cosiendo, tratando prendas de segunda mano hasta que se volvían otra cosa. Con el tiempo se sumaron los cuadros y la joyería, menos como un salto y más como la misma búsqueda con otras herramientas.',
      'Trabajo en Buenos Aires, en tiradas cortas y a mano. No es una tienda — es donde muestro lo que voy haciendo. Si algo te interesa, hay un botón de consulta en cada pieza.',
    ],
    disciplines: [
      { number: '01', title: 'ROPA DISEÑADA', description: 'Piezas pensadas de cero, de la idea al patrón.' },
      { number: '02', title: 'ROPA TRATADA', description: 'Prendas recuperadas e intervenidas a mano.' },
      { number: '03', title: 'CUADROS', description: 'Pintura como otra forma de decir lo mismo.' },
      { number: '04', title: 'JOYERÍA', description: 'Anillos y piezas, trabajados uno por uno.' },
      { number: '05', title: 'OBJETOS', description: 'Textiles y objetos para el hogar, la misma lógica a otra escala.' },
    ],
    locationLabel: '★ BUENOS AIRES, AR',
    quote: '"El sueño siempre fue más grande que la ciudad."',
    manifestoLabel: 'MANIFESTO',
  },
  contact: {
    title: 'CONTACTO',
    subtitle: 'Para consultas sobre piezas del portfolio o colaboraciones.',
    whatsapp: 'WHATSAPP',
    instagram: 'INSTAGRAM',
    email: 'EMAIL',
    footerNote: '★ BUENOS AIRES, AR — @KIDDREAMSBIG',
  },
  inquiryOverlay: {
    title: '★ CONSULTAS',
    whatsapp: 'WHATSAPP',
    instagram: 'INSTAGRAM',
    email: 'EMAIL',
  },
  footer: {
    location: '★ BUENOS AIRES, AR',
    copyright: '© 2026 KID DREAMS BIG — TODOS LOS DERECHOS RESERVADOS',
    credit: 'c/o KID DREAMS BIG',
  },
}

const en: Dictionary = {
  nav: { about: 'ABOUT', contact: 'CONTACT' },
  categories: {
    designed: { label: 'DESIGNED CLOTHING', tagline: 'Original pieces, designed from scratch.', tag: 'ORIGINAL DESIGN' },
    treated: { label: 'TREATED CLOTHING', tagline: 'Garments reworked and transformed by hand.', tag: 'REWORKED PIECE' },
    paintings: { label: 'PAINTINGS', tagline: 'Works on canvas.', tag: 'ONE OF ONE' },
    jewelry: { label: 'JEWELRY', tagline: 'Handmade rings and pieces.', tag: 'HANDMADE' },
    objects: { label: 'OBJECTS', tagline: 'Objects and textiles for the home.', tag: 'ONE OF ONE' },
  },
  home: {
    viewAll: 'VIEW ALL →',
    aboutTeaser: {
      eyebrow: 'ABOUT ME',
      headingPlain: 'Clothing, paintings, jewelry —',
      headingItalic: 'all from the same place.',
      body: 'Every piece in this portfolio comes out of the same workshop: clothing designed from scratch, hand-treated garments, paintings and jewelry. One eye behind all of it.',
      cta: 'LEARN MORE →',
    },
  },
  categoryPage: { comingSoon: 'Coming soon.' },
  piece: {
    backTo: 'BACK TO',
    pieceLabel: 'PIECE',
    materialsLabel: 'TECHNIQUE / MATERIALS',
    inquire: 'INQUIRE',
    moreFromSeries: 'MORE FROM THIS SERIES',
  },
  about: {
    eyebrow: 'ABOUT ME',
    intro: [
      'This portfolio brings together everything I make by hand: clothing designed from scratch, reworked and reclaimed garments, paintings, and jewelry. Different materials, one eye behind all of it.',
      "I started with clothing — cutting, sewing, treating secondhand garments until they became something else. Paintings and jewelry came later, less like a leap and more like the same search with different tools.",
      "I work in Buenos Aires, in small batches, by hand. This isn't a store — it's where I show what I'm working on. If something catches your eye, there's an inquire button on every piece.",
    ],
    disciplines: [
      { number: '01', title: 'DESIGNED CLOTHING', description: 'Pieces thought from zero, from idea to pattern.' },
      { number: '02', title: 'TREATED CLOTHING', description: 'Reclaimed garments, reworked by hand.' },
      { number: '03', title: 'PAINTINGS', description: 'Painting as another way of saying the same thing.' },
      { number: '04', title: 'JEWELRY', description: 'Rings and pieces, worked one at a time.' },
      { number: '05', title: 'OBJECTS', description: 'Textiles and objects for the home, the same logic at another scale.' },
    ],
    locationLabel: '★ BUENOS AIRES, AR',
    quote: '"The dream was always bigger than the city."',
    manifestoLabel: 'MANIFESTO',
  },
  contact: {
    title: 'CONTACT',
    subtitle: 'For inquiries about portfolio pieces or collaborations.',
    whatsapp: 'WHATSAPP',
    instagram: 'INSTAGRAM',
    email: 'EMAIL',
    footerNote: '★ BUENOS AIRES, AR — @KIDDREAMSBIG',
  },
  inquiryOverlay: {
    title: '★ INQUIRIES',
    whatsapp: 'WHATSAPP',
    instagram: 'INSTAGRAM',
    email: 'EMAIL',
  },
  footer: {
    location: '★ BUENOS AIRES, AR',
    copyright: '© 2026 KID DREAMS BIG — ALL RIGHTS RESERVED',
    credit: 'c/o KID DREAMS BIG',
  },
}

const fr: Dictionary = {
  nav: { about: 'À PROPOS', contact: 'CONTACT' },
  categories: {
    designed: { label: 'VÊTEMENTS CONÇUS', tagline: 'Pièces originales, conçues de zéro.', tag: 'DESIGN ORIGINAL' },
    treated: { label: 'VÊTEMENTS TRAITÉS', tagline: 'Vêtements retravaillés et transformés à la main.', tag: 'PIÈCE RETRAVAILLÉE' },
    paintings: { label: 'TABLEAUX', tagline: 'Œuvres sur toile.', tag: 'PIÈCE UNIQUE' },
    jewelry: { label: 'BIJOUX', tagline: 'Bagues et pièces faites à la main.', tag: 'FAIT MAIN' },
    objects: { label: 'OBJETS', tagline: 'Objets et textiles pour la maison.', tag: 'PIÈCE UNIQUE' },
  },
  home: {
    viewAll: 'VOIR TOUT →',
    aboutTeaser: {
      eyebrow: 'À PROPOS',
      headingPlain: 'Vêtements, tableaux, bijoux —',
      headingItalic: 'tout vient du même endroit.',
      body: "Chaque pièce de ce portfolio sort du même atelier : vêtements conçus de zéro, vêtements traités à la main, tableaux et bijoux. Un seul regard derrière tout ça.",
      cta: 'EN SAVOIR PLUS →',
    },
  },
  categoryPage: { comingSoon: 'Bientôt disponible.' },
  piece: {
    backTo: 'RETOUR À',
    pieceLabel: 'PIÈCE',
    materialsLabel: 'TECHNIQUE / MATÉRIAUX',
    inquire: 'CONTACTER',
    moreFromSeries: 'PLUS DE CETTE SÉRIE',
  },
  about: {
    eyebrow: 'À PROPOS DE MOI',
    intro: [
      "Ce portfolio réunit tout ce que je fais à la main : vêtements conçus de zéro, vêtements retravaillés et récupérés, tableaux et bijoux. Des matériaux différents, un seul regard derrière tout ça.",
      "J'ai commencé par les vêtements — couper, coudre, traiter des vêtements de seconde main jusqu'à ce qu'ils deviennent autre chose. Les tableaux et les bijoux sont venus plus tard, moins comme un saut que comme la même recherche avec d'autres outils.",
      "Je travaille à Buenos Aires, en petites séries et à la main. Ce n'est pas une boutique — c'est là où je montre ce que je fais. Si quelque chose vous intéresse, il y a un bouton de contact sur chaque pièce.",
    ],
    disciplines: [
      { number: '01', title: 'VÊTEMENTS CONÇUS', description: "Pièces pensées de zéro, de l'idée au patron." },
      { number: '02', title: 'VÊTEMENTS TRAITÉS', description: 'Vêtements récupérés, retravaillés à la main.' },
      { number: '03', title: 'TABLEAUX', description: 'La peinture comme une autre façon de dire la même chose.' },
      { number: '04', title: 'BIJOUX', description: 'Bagues et pièces, travaillées une par une.' },
      { number: '05', title: 'OBJETS', description: 'Textiles et objets pour la maison, la même logique à une autre échelle.' },
    ],
    locationLabel: '★ BUENOS AIRES, AR',
    quote: '« Le rêve a toujours été plus grand que la ville. »',
    manifestoLabel: 'MANIFESTE',
  },
  contact: {
    title: 'CONTACT',
    subtitle: 'Pour toute question sur une pièce du portfolio ou une collaboration.',
    whatsapp: 'WHATSAPP',
    instagram: 'INSTAGRAM',
    email: 'EMAIL',
    footerNote: '★ BUENOS AIRES, AR — @KIDDREAMSBIG',
  },
  inquiryOverlay: {
    title: '★ CONTACT',
    whatsapp: 'WHATSAPP',
    instagram: 'INSTAGRAM',
    email: 'EMAIL',
  },
  footer: {
    location: '★ BUENOS AIRES, AR',
    copyright: '© 2026 KID DREAMS BIG — TOUS DROITS RÉSERVÉS',
    credit: 'c/o KID DREAMS BIG',
  },
}

const DICTIONARIES: Record<Locale, Dictionary> = { es, en, fr }

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale]
}
