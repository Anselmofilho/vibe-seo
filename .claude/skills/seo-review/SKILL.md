# SEO Review

Skill for SEO review of blog articles.

## Activation

- "seo review"
- "review seo"
- "seo analysis"
- "article seo"

## Instructions

When reviewing an article for SEO, follow this checklist:

### 1. Main Keyword Analysis

- [ ] Keyword present in H1 (title)
- [ ] Keyword in the first 100 words
- [ ] Keyword in meta description
- [ ] Keyword in slug/URL
- [ ] Adequate density (1-2% of text)

### 2. Secondary Keywords

- [ ] At least 2-3 secondary keywords included
- [ ] Secondary keywords in H2s when natural
- [ ] Semantic variations distributed in text

### 3. Content Structure

- [ ] Unique and optimized H1
- [ ] Descriptive H2s with keywords when appropriate
- [ ] Correct hierarchy (H1 > H2 > H3)
- [ ] Short paragraphs (max 3-4 lines)
- [ ] Lists and bullets for scannability

### 4. Meta Tags

- [ ] Title tag: 50-60 characters, keyword at the beginning
- [ ] Meta description: 150-160 characters, with CTA
- [ ] Alt text on images with keyword

### 5. Links

- [ ] Internal links to related blog posts
- [ ] External links to authoritative sources (standards bodies, technical sites)
- [ ] Descriptive anchor text (avoid "click here")

### 6. User Experience

- [ ] Introduction that hooks (problem/pain opening)
- [ ] Content answers search intent
- [ ] Clear CTA at the end
- [ ] FAQ when relevant (helps with featured snippets)

### 7. Brand and Technical Aspects

- [ ] Tone matches the brand persona defined in CLAUDE.md
- [ ] References to relevant industry standards when applicable
- [ ] Brand positioning is subtle and natural
- [ ] Language matches `brand.language` from `src/config/site.config.ts`

## Review Format

When presenting the review, use this format:

```markdown
## SEO Review: [Article Title]

### Main Keyword: [keyword]
- Volume: X/month
- KD: X

### Positive Points
- [item]
- [item]

### Required Adjustments
- [item] -> Suggestion: [correction]
- [item] -> Suggestion: [correction]

### Improvement Suggestions
1. [suggestion]
2. [suggestion]

### Overall Score: X/10
```

## Project Context

- **Site configuration:** `src/config/site.config.ts` (categories, pillars, brand info)
- **Documentation:** `CLAUDE.md`
- **Existing posts:** `src/content/blog/`

Read categories and pillars from `src/config/site.config.ts` rather than using hardcoded values. The config file contains all valid category IDs, names, pillar definitions, and brand information needed for review.
