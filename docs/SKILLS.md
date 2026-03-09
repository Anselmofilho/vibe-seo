# Claude Code Skills

vibe-seo includes built-in Claude Code skills for AI-powered content workflow.

## Content Creation

### /seo-writing
Generates SEO-optimized blog posts with strategic keyword targeting.

**Usage:** Type `/seo-writing` followed by your target keyword.

**What it does:**
1. Analyzes keyword intent and competition
2. Creates an optimized outline
3. Writes the full article with proper heading hierarchy
4. Adds meta description, FAQ section, internal links
5. Fetches a relevant image from Pexels

**Prerequisites:** Set `PEXELS_API_KEY` environment variable.

### /steal-like-an-artist
Adapts reference articles from other sources into original content for your niche.

**Usage:** Type `/steal-like-an-artist` with a reference URL.

**What it does:**
1. Analyzes the reference article structure
2. Extracts key insights and data
3. Rewrites for your audience and brand voice
4. Adds original examples and perspectives

## Content Review

### /seo-review
Audits an existing blog post for SEO best practices.

**What it checks:**
- Title tag optimization
- Meta description quality
- Heading hierarchy (H1 → H2 → H3)
- Keyword density and placement
- Internal linking
- Image alt text
- Content length

### /seo-tecnico
Runs a Lighthouse performance audit on your site.

**Prerequisites:** Run `cd .claude/skills/seo-tecnico/scripts && npm install` first.

## Content Planning

### /content-calendar
Generates an editorial calendar based on pillar-cluster gap analysis.

### /silo-health
Audits the pillar-cluster link integrity of your blog.

## Productivity

### /daily-log
Logs session activities to your Obsidian vault.
