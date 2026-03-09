# Technical SEO - Lighthouse Auditor

Skill for technical SEO auditing using Google Lighthouse. Analyzes performance, accessibility, best practices, and SEO of your site.

## Activation

- "technical seo"
- "lighthouse audit"
- "audit site"
- "site performance"
- "core web vitals"

## Requirements

- Node.js 18+
- Google Chrome or Chromium installed

### Installation (first time)

```bash
cd $PROJECT_ROOT/.claude/skills/seo-tecnico/scripts
npm install
```

## How to Use

The site URL should be read from `src/config/site.config.ts` (the `urls.site` value). Replace `YOUR_SITE_URL` below with that value.

### Audit with Visual Summary

```bash
node $PROJECT_ROOT/.claude/skills/seo-tecnico/scripts/audit.js YOUR_SITE_URL --output=summary
```

### Audit with JSON (for detailed analysis)

```bash
node $PROJECT_ROOT/.claude/skills/seo-tecnico/scripts/audit.js YOUR_SITE_URL
```

### Local Server (development)

```bash
node $PROJECT_ROOT/.claude/skills/seo-tecnico/scripts/audit.js http://localhost:4321 --output=summary
```

### Save Results

```bash
node $PROJECT_ROOT/.claude/skills/seo-tecnico/scripts/audit.js YOUR_SITE_URL --save=audit-results.json
```

## Performance Targets (customize in CLAUDE.md)

| Metric | Target | Priority |
|--------|--------|----------|
| Performance | 90+ | High |
| Accessibility | 95+ | High |
| Best Practices | 90+ | Medium |
| SEO | 95+ | High |
| LCP | < 2.5s | High |
| FID/TBT | < 100ms | High |
| CLS | < 0.1 | High |

## Audit Categories

### Performance
- First Contentful Paint (FCP)
- Largest Contentful Paint (LCP)
- Total Blocking Time (TBT)
- Cumulative Layout Shift (CLS)
- Speed Index

### SEO
- Meta tags (title, description)
- Canonical URLs
- Heading structure (H1, H2, H3)
- Alt text on images
- Crawlable links
- Mobile-friendly

### Accessibility
- Color contrast
- Form labels
- ARIA attributes
- Keyboard navigation
- Alt text

### Best Practices
- HTTPS
- No console errors
- Optimized images
- Optimized web fonts

## Workflow

1. **Run audit** on production site or localhost
2. **Analyze scores** vs project targets
3. **Identify issues** (critical and serious)
4. **Implement fixes** prioritized by impact
5. **Re-audit** to verify improvements

## Common Fixes for Astro

### Meta Tags (SEOHead.astro)

```astro
---
interface Props {
  title: string;
  description: string;
  image?: string;
  canonical?: string;
}

const { title, description, image = '/og-image.png', canonical } = Astro.props;
const canonicalURL = canonical || new URL(Astro.url.pathname, Astro.site);
---

<title>{title}</title>
<meta name="description" content={description} />
<link rel="canonical" href={canonicalURL} />

<!-- Open Graph -->
<meta property="og:title" content={title} />
<meta property="og:description" content={description} />
<meta property="og:image" content={new URL(image, Astro.site)} />
<meta property="og:url" content={canonicalURL} />
<meta property="og:type" content="website" />

<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content={title} />
<meta name="twitter:description" content={description} />
<meta name="twitter:image" content={new URL(image, Astro.site)} />
```

### Optimized Images (Astro Image)

```astro
---
import { Image } from 'astro:assets';
import heroImage from '../assets/hero.jpg';
---

<Image
  src={heroImage}
  alt="Image description"
  width={1200}
  height={630}
  format="webp"
  loading="lazy"
/>
```

### Font Preloading

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" />
```

### Schema.org JSON-LD

Read brand and URL values from `src/config/site.config.ts`:

```astro
---
import { brand, urls } from '../config/site.config';
---

<script type="application/ld+json" set:html={JSON.stringify({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": title,
  "description": description,
  "author": {
    "@type": "Organization",
    "name": brand.name
  },
  "publisher": {
    "@type": "Organization",
    "name": brand.name,
    "logo": {
      "@type": "ImageObject",
      "url": `${urls.site}${urls.logo}`
    }
  }
})} />
```

## Interpreting Results

### Scores

| Score | Meaning | Action |
|-------|---------|--------|
| 90-100 | Good | Maintain |
| 50-89 | Needs improvement | Prioritize fixes |
| 0-49 | Poor | Urgent action |

### Issue Severity

| Type | Description |
|------|-------------|
| Critical | Score 0 - Resolve immediately |
| Serious | Score < 0.5 - High priority |
| Moderate | Score < 0.9 - Medium priority |
| Minor | Score >= 0.9 - Low priority |
