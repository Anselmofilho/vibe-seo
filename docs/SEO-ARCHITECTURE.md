# SEO Architecture: Pillar-Cluster Model

## What is Pillar-Cluster SEO?

The pillar-cluster model organizes content into topic hubs that signal topical authority to search engines.

### Pillar Pages
Comprehensive, authoritative guides (2000+ words) that cover a broad topic. These are your main ranking targets.

### Cluster Posts
Detailed articles (800-1500 words) that cover specific sub-topics within a pillar. Each cluster links back to its pillar page.

### The Link Structure

```
[Pillar Page: "Complete Guide to X"]
    ↕ bidirectional links ↕
[Cluster: "How to do Y"]
[Cluster: "5 Tips for Z"]
[Cluster: "Common Mistakes in X"]
```

## How vibe-seo Implements This

### 1. Define Pillars in Config
Each pillar in `site.config.ts` creates a URL namespace: `/blog/{pillar-slug}/`

### 2. Create Pillar Pages
Write a comprehensive `.md` file with `isPillar: true` in frontmatter.

### 3. Create Cluster Posts
Write detailed posts with `pillar: "pillar-id"` in frontmatter.

### 4. Audit with /silo-health
Run the silo-health skill to verify all links are in place.

## URL Structure

```
/blog/                          → Blog index
/blog/getting-started/          → Pillar page
/blog/getting-started/5-tips/   → Cluster post
/blog/best-practices/           → Another pillar
```

## Best Practices

1. **Start with 2-3 pillars** — don't spread too thin
2. **Write pillar pages first** — they anchor the cluster
3. **Aim for 5-10 clusters per pillar** — builds topical depth
4. **Always link bidirectionally** — pillar ↔ cluster
5. **Use the content calendar skill** — keep coverage balanced
6. **Audit monthly** — use /silo-health to catch gaps
