# vibe-seo

A production-ready SEO blog template built with **Astro + Tailwind CSS**, designed to be fully customized from a single config file. Includes Claude Code skills for AI-powered content automation and an Obsidian vault template for knowledge management.

Built entirely via "vibe coding" with Claude Code.

## Features

- **Pillar-Cluster SEO Architecture** — Built-in content silo structure for topical authority
- **Single Config File** — Edit `src/config/site.config.ts` to customize everything
- **StoryBrand Homepage** — Proven conversion framework (Hero → Empathy → Plan → Services → Authority → Failure → Success)
- **Claude Code Skills** — AI-powered content generation, SEO review, and content planning
- **Obsidian Vault** — Knowledge management template with Kanban, daily logs, and SEO tracking
- **Modern Design** — Scroll animations, glassmorphism header, responsive mobile menu
- **Schema.org Markup** — Article, Breadcrumb, FAQ, and Organization schemas
- **Cookie Consent** — GDPR/LGPD compliant with Klaro
- **Analytics Ready** — PostHog and GA4 support (optional, privacy-friendly)
- **Newsletter Integration** — Formspree-compatible signup forms
- **Lighthouse 90+** — Optimized for Core Web Vitals

## Quick Start

```bash
# Clone the repo
git clone https://github.com/Anselmofilho/vibe-seo.git
cd vibe-seo

# Install dependencies
npm install

# Configure your brand
# Edit src/config/site.config.ts with your brand details

# Start development
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) to see your site.

## Configuration

Everything is configured in `src/config/site.config.ts`:

| Section | What it controls |
|---------|-----------------|
| `brand` | Name, tagline, description, language, author |
| `urls` | Site URL, logo path, OG image, favicon |
| `contact` | Email, phone, WhatsApp, LinkedIn, address |
| `pillars` | Content pillar definitions (SEO silos) |
| `categories` | Blog post categories |
| `services` | Homepage service cards |
| `authority` | Stats and credentials |
| `analytics` | PostHog and GA4 IDs (optional) |
| `newsletter` | Form action, copy text |
| `colors` | Primary and accent color palettes |
| `seo` | Title template, default meta, schema type |
| `navigation` | Menu items and CTA button |
| `footer` | Footer links and copyright |

See [docs/CONFIGURATION.md](docs/CONFIGURATION.md) for detailed documentation.

## Architecture

```
src/
├── config/
│   └── site.config.ts    # Single source of truth
├── components/
│   ├── layout/            # BaseLayout, Header, Footer
│   ├── schema/            # JSON-LD structured data
│   └── *.astro            # StoryBrand sections, blog components
├── content/
│   └── blog/              # Markdown blog posts
├── layouts/               # PostLayout, PillarLayout
├── pages/                 # Routes
└── data/                  # Re-exports from config
```

### Pillar-Cluster SEO

Posts are organized into **pillars** (broad topic hubs) and **clusters** (detailed sub-topics):

```
Pillar: "Getting Started" (comprehensive guide)
  └── Cluster: "5 Tips for Beginners" (specific article)
  └── Cluster: "Common Mistakes" (specific article)
  └── Cluster: "Tools You Need" (specific article)
```

Each cluster links back to its pillar, and each pillar links to all its clusters. This builds **topical authority** with search engines.

See [docs/SEO-ARCHITECTURE.md](docs/SEO-ARCHITECTURE.md) for details.

## Claude Code Skills

Built-in skills for AI-powered content workflow:

| Skill | Command | Description |
|-------|---------|-------------|
| SEO Writing | `/seo-writing` | Generate SEO-optimized blog posts |
| Steal Like an Artist | `/steal-like-an-artist` | Adapt reference articles for your niche |
| SEO Review | `/seo-review` | Audit posts for SEO best practices |
| Technical SEO | `/seo-tecnico` | Run Lighthouse audits |
| Content Calendar | `/content-calendar` | Plan content based on pillar gaps |
| Silo Health | `/silo-health` | Audit pillar-cluster link integrity |
| Daily Log | `/daily-log` | Log activities to Obsidian vault |

See [docs/SKILLS.md](docs/SKILLS.md) for detailed skill documentation.

## Obsidian Vault

Copy the `obsidian-vault/` directory to your Obsidian vault location for a ready-to-use knowledge management setup:

```bash
cp -r obsidian-vault/ ~/Obsidian/my-project/
```

Includes templates for daily logs, blog post briefs, weekly SEO reports, and a Kanban board.

See [docs/OBSIDIAN.md](docs/OBSIDIAN.md) for setup guide.

## Deployment

### Netlify
```bash
npm run build
# Deploy dist/ directory
```

### Vercel
```bash
npx vercel
```

### Cloudflare Pages
Connect your GitHub repo and set build command to `npm run build` with output directory `dist/`.

## Tech Stack

- [Astro](https://astro.build) — Static site generation
- [Tailwind CSS](https://tailwindcss.com) — Utility-first styling
- [TypeScript](https://www.typescriptlang.org) — Type safety
- [Klaro](https://klaro.org) — Cookie consent
- [Formspree](https://formspree.io) — Form handling

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — see [LICENSE](LICENSE) for details.

---

Built with Claude Code. If you find this useful, give it a star!
