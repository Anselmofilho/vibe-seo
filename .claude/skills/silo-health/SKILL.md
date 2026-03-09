# Silo Health Audit

## Trigger
Activate with: "silo-health", "silo audit", "link health", "pillar health"

## Description
Audits the pillar-cluster SEO structure of the blog. Checks for orphan posts, missing internal links, duplicate keywords, and broken silo connections.

## Process
1. Read all blog posts from src/content/blog/
2. Group posts by pillar assignment
3. Check each cluster post links back to its pillar page
4. Check each pillar page links to its cluster posts
5. Find orphan posts (no pillar assigned)
6. Find duplicate target keywords across posts
7. Check for missing cross-links between related posts

## Output
A structured report with:
- **Health Score**: Overall percentage
- **Orphan Posts**: Posts without pillar assignment
- **Missing Backlinks**: Cluster posts that don't link to pillar
- **Missing Forward Links**: Pillar pages missing links to clusters
- **Keyword Conflicts**: Posts targeting the same keyword
- **Recommendations**: Prioritized action items

## Rules
- Read frontmatter to determine pillar assignment
- Parse markdown content to find internal links
- Reference src/config/site.config.ts for valid pillar IDs
