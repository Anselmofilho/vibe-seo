# CLAUDE.md — vibe-seo

## Parallel Execution

For web development tasks, run operations concurrently when possible:
- Component development in parallel
- Page updates in parallel
- Content creation in parallel

## Obsidian Integration

### Vault Path
<!-- UPDATE: Set your Obsidian vault path -->
`~/Obsidian/my-project/`

### When to Log
- Ask the user before logging anything
- Use `/daily-log` skill after user confirmation
- Not everything needs to be logged — respect user autonomy

## Project Context

### Type
Blog / Content Portal with SEO-optimized pillar-cluster architecture.

### Brand
See `src/config/site.config.ts` for all brand configuration.

### Content Strategy
- **Primary Goal**: Lead generation through newsletter signups
- **Secondary Goal**: Establish authority through content
- **Architecture**: Pillar-cluster SEO silos

### Categories
Defined in `src/config/site.config.ts` → `categories`

### Pillars
Defined in `src/config/site.config.ts` → `pillars`

## Tech Stack

- **Framework**: Astro (static site generation)
- **Styling**: Tailwind CSS
- **Content**: Markdown with Astro Content Collections
- **Forms**: Formspree (configurable)
- **Analytics**: PostHog + GA4 (optional, configured in site.config.ts)

## Design System

### Colors
Defined in `src/config/site.config.ts` → `colors` and applied via `tailwind.config.mjs`.

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: font-bold, text-neutral-900
- **Body**: text-neutral-600, leading-relaxed

### Animations
Scroll-triggered fade-in, glassmorphism header, hover elevations. All defined in `tailwind.config.mjs`.

## File Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `PostCard.astro` |
| Pages | kebab-case | `about.astro` |
| Blog posts | kebab-case | `getting-started.md` |
| Images | kebab-case | `hero-placeholder.webp` |

## Commands

```bash
npm run dev        # Development server at localhost:4321
npm run build      # Production build
npm run preview    # Preview production build
```

## Performance Targets

- Lighthouse Performance: 90+
- Lighthouse Accessibility: 95+
- Lighthouse SEO: 95+
- LCP: < 2.5s
- CLS: < 0.1

## Important Rules

1. All brand values come from `src/config/site.config.ts`
2. Modern design with animations and micro-interactions
3. Mobile-first responsive
4. SEO optimized with proper heading hierarchy
5. Lead capture via newsletter
