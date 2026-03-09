# Content Calendar Generator

## Trigger
Activate with: "content-calendar", "editorial calendar", "plan content"

## Description
Generates an editorial calendar based on pillar-cluster gap analysis. Reads pillars from `src/config/site.config.ts` and existing posts from `src/content/blog/` to identify gaps.

## Process
1. Read all pillars from site.config.ts
2. Scan existing blog posts and group by pillar
3. Identify which pillars have fewer posts (gaps)
4. Suggest N posts per pillar to balance coverage
5. Output a markdown table with: Date | Pillar | Title | Target Keyword | Priority

## Output Format
A markdown table calendar for the next 4 weeks, balanced across all pillars.

## Rules
- Prioritize pillars with fewer existing posts
- Each post suggestion includes a target keyword
- Suggest 2-3 posts per week
- Mix pillar pages and cluster posts
- Reference $PROJECT_ROOT/src/config/site.config.ts for pillar definitions
