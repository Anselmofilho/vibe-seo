# Configuration Guide

## Overview

All site configuration lives in `src/config/site.config.ts`. This is the single file you need to edit to customize your vibe-seo site.

## Brand Settings

```typescript
export const brand = {
  name: 'Your Brand',           // Used in header, footer, meta tags
  tagline: 'Your Tagline',      // Used in hero section and SEO
  description: 'Your desc...',  // Default meta description
  language: 'en',               // HTML lang attribute
  locale: 'en_US',              // og:locale
  author: {
    name: 'Your Team',          // Blog post author
    credentials: 'Your creds',  // Footer credentials
    bio: 'About your team...',  // Author bio component
  },
  foundedYear: 2020,            // Copyright start year
};
```

## URLs

```typescript
export const urls = {
  site: 'https://yourdomain.com',  // Used in canonical URLs, schema
  logo: '/logo.svg',               // Header/footer logo
  ogImage: '/og-image.png',        // Default Open Graph image
  favicon: '/favicon.svg',         // Browser tab icon
};
```

## Content Pillars

Pillars define your SEO content architecture. Each pillar becomes a URL namespace:

```typescript
export const pillars = [
  {
    id: 'my-topic',               // Used in frontmatter
    name: 'My Topic',             // Display name
    slug: 'my-topic',             // URL segment: /blog/my-topic/
    description: 'About...',      // Pillar page description
    keyword: 'target keyword',    // Primary SEO keyword
    volume: 5000,                 // Monthly search volume
    icon: '🚀',                   // Display icon
  },
];
```

Posts reference pillars in their frontmatter:

```yaml
---
pillar: "my-topic"
isPillar: true  # true for the main pillar page
---
```

## Analytics

Both analytics providers are optional. Leave the key empty to disable:

```typescript
export const analytics = {
  posthogKey: '',        // PostHog project key
  posthogHost: '...',    // PostHog host URL
  ga4Id: '',             // Google Analytics 4 ID
};
```

## Colors

Colors are imported by `tailwind.config.mjs` automatically:

```typescript
export const colors = {
  primary: {
    50: '#eff6ff',
    // ... full palette
    900: '#0f172a',
  },
  accent: {
    400: '#e8e827',
    500: '#dfff00',
    600: '#c9e600',
  },
};
```

## Navigation

```typescript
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
```
