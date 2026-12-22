/**
 * Datos personales y de marca. Todo lo que aparece aquí proviene del
 * sitio anterior, del README del repositorio o de los READMEs públicos
 * en github.com/NachoRob. No agregar experiencia, métricas ni enlaces
 * que no sean verificables.
 */

export const site = {
  brand: 'NachoDev',
  name: 'Ignacio Robles',
  shortName: 'Nacho',
  philosophy: ['Construir', 'Entender', 'Compartir'] as const,
  // Firma oficial de marca (2026-12-12): "Ignacio Robles · Cloud & AI Engineer".
  // El perfil full-stack queda implícito en los proyectos, no en el titular.
  roles: ['Cloud & AI Engineer'] as const,
  title: 'Ignacio Robles · Cloud & AI Engineer · Agentes de IA en Chile',
  description:
    'Soy Ignacio Robles (NachoDev), Cloud & AI Engineer en Chile. Construyo agentes de IA y sistemas en Google Cloud, y explico cómo hacerlo en @nachodev.tech.',
  locale: 'es_CL',
  lang: 'es',
  location: 'Chile',
  email: 'ignaciorob86@gmail.com',
  // PENDIENTE: no hay CV en el repositorio. Cuando exista, súbelo a /public/cv.pdf y define la ruta aquí.
  cvUrl: null as string | null,
} as const;

export type SocialLink = {
  label: string;
  href: string;
  handle: string;
  icon: 'github' | 'linkedin' | 'instagram' | 'mail';
};

export const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/NachoRob', handle: '@NachoRob', icon: 'github' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ignacioroblesr/',
    handle: 'in/ignacioroblesr',
    icon: 'linkedin',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/nachodev.tech/',
    handle: '@nachodev.tech',
    icon: 'instagram',
  },
  { label: 'Email', href: `mailto:${site.email}`, handle: site.email, icon: 'mail' },
];

export const nav = [
  { label: 'Qué hago', href: '#especialidades' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Contenido', href: '#comparto' },
  { label: 'Artículos', href: '#articulos' },
  { label: 'Contacto', href: '#contacto' },
] as const;

/** Rol actual. La trayectoria completa vive en LinkedIn, no en el sitio. */
export const current = {
  company: 'D2B Inteligencia Digital',
  url: 'https://d2b.cl/',
} as const;
