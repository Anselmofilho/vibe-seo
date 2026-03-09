/**
 * site.config.ts — The single file you edit to customize your vibe-seo site.
 *
 * Every brand-specific value lives here. Components, layouts, and pages
 * all import from this file so you never have to hunt through templates.
 */

// ─── Brand ────────────────────────────────────────────────────────────
export const brand = {
  name: 'Acme Blog',
  tagline: 'Your Tagline Goes Here',
  description:
    'A production-ready SEO blog built with Astro, Tailwind CSS, and Claude Code skills.',
  language: 'en' as const,       // 'en' | 'pt-BR' | any BCP-47 tag
  locale: 'en_US',               // for og:locale
  author: {
    name: 'Your Team',
    credentials: 'Your credentials here',
    bio: 'Write a short bio about your team or company. This appears in the author section of blog posts and the about page.',
  },
  /** Year your company was founded — used in copyright & stats */
  foundedYear: 2020,
};

// ─── URLs ─────────────────────────────────────────────────────────────
export const urls = {
  site: 'https://example.com',
  logo: '/logo.svg',
  ogImage: '/og-image.png',
  favicon: '/favicon.svg',
};

// ─── Contact ──────────────────────────────────────────────────────────
export const contact = {
  email: 'hello@example.com',
  phone: '',                      // e.g. '+1-555-123-4567'
  whatsapp: '',                   // e.g. '15551234567' (digits only, with country code)
  linkedin: '',                   // e.g. 'https://linkedin.com/company/acme'
  address: {
    street: '',
    city: '',
    region: '',
    postalCode: '',
    country: '',
  },
};

// ─── Content Pillars ──────────────────────────────────────────────────
export interface Pillar {
  id: string;
  name: string;
  slug: string;
  description: string;
  keyword: string;
  volume: number;
  icon: string;
}

export const pillars: Pillar[] = [
  {
    id: 'getting-started',
    name: 'Getting Started',
    slug: 'getting-started',
    description: 'Everything you need to know to get up and running.',
    keyword: 'getting started guide',
    volume: 5000,
    icon: '🚀',
  },
  {
    id: 'best-practices',
    name: 'Best Practices',
    slug: 'best-practices',
    description: 'Proven strategies and tips for success.',
    keyword: 'best practices',
    volume: 8000,
    icon: '✅',
  },
];

export function getPillarById(id: string): Pillar | undefined {
  return pillars.find((p) => p.id === id);
}

export function getPillarBySlug(slug: string): Pillar | undefined {
  return pillars.find((p) => p.slug === slug);
}

// ─── Categories ───────────────────────────────────────────────────────
export const categories = [
  { id: 'tutorials', name: 'Tutorials' },
  { id: 'guides', name: 'Guides' },
  { id: 'news', name: 'News' },
];

// ─── Services (for StoryBrand homepage) ───────────────────────────────
export const services = [
  {
    title: 'Service One',
    description: 'A brief description of your first service offering.',
    icon: '⚡',
    features: ['Feature A', 'Feature B', 'Feature C'],
  },
  {
    title: 'Service Two',
    description: 'A brief description of your second service offering.',
    icon: '🔧',
    features: ['Feature D', 'Feature E', 'Feature F'],
  },
  {
    title: 'Service Three',
    description: 'A brief description of your third service offering.',
    icon: '🛡️',
    features: ['Feature G', 'Feature H', 'Feature I'],
  },
  {
    title: 'Service Four',
    description: 'A brief description of your fourth service offering.',
    icon: '📊',
    features: ['Feature J', 'Feature K', 'Feature L'],
  },
];

// ─── Authority stats ──────────────────────────────────────────────────
export const authority = {
  stats: [
    { value: '10+', label: 'Years Experience' },
    { value: '500+', label: 'Projects Delivered' },
    { value: '100%', label: 'Client Satisfaction' },
    { value: '0', label: 'Incidents' },
  ],
  credentials: [
    'Industry Certified',
    'Licensed Professional',
    'Award Winner',
  ],
};

// ─── Analytics (leave empty to disable) ───────────────────────────────
export const analytics = {
  posthogKey: '',                 // e.g. 'phc_xxxx'
  posthogHost: 'https://us.i.posthog.com',
  ga4Id: '',                      // e.g. 'G-XXXXXXXXXX'
};

// ─── Newsletter ───────────────────────────────────────────────────────
export const newsletter = {
  formAction: 'https://formspree.io/f/YOUR_FORM_ID',
  title: 'Get insights delivered to your inbox',
  description: 'A weekly curated newsletter with tips, strategies, and industry news.',
  cta: 'Subscribe',
  socialProof: '+500 professionals already subscribed',
};

// ─── Colors ───────────────────────────────────────────────────────────
export const colors = {
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#0052cc',
    600: '#0047ab',
    700: '#003d91',
    800: '#1e3a5f',
    900: '#0f172a',
  },
  accent: {
    400: '#e8e827',
    500: '#dfff00',
    600: '#c9e600',
  },
};

// ─── SEO Defaults ─────────────────────────────────────────────────────
export const seo = {
  titleTemplate: `%s | ${brand.name}`,
  defaultTitle: `${brand.name} | ${brand.tagline}`,
  defaultDescription: brand.description,
  schemaType: 'ProfessionalService' as const, // 'ProfessionalService' | 'Organization' | 'Blog'
  serviceTypes: ['Consulting', 'Training', 'Support'],
};

// ─── Navigation ───────────────────────────────────────────────────────
export const navigation = {
  menu: [
    { label: 'Services', href: '/#services' },
    { label: 'Blog', href: '/blog' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  cta: {
    label: 'Get a Quote',
    href: '/contact',
  },
};

// ─── Footer ───────────────────────────────────────────────────────────
export const footer = {
  services: [
    { name: 'Service One', href: '/#services' },
    { name: 'Service Two', href: '/#services' },
    { name: 'Service Three', href: '/#services' },
    { name: 'Service Four', href: '/#services' },
  ],
  quickLinks: [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/#services' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ],
  copyright: `© ${new Date().getFullYear()} ${brand.name}. All rights reserved.`,
  legalLinks: [
    { name: 'Privacy', href: '/privacy' },
    { name: 'Terms', href: '/terms' },
  ],
};
