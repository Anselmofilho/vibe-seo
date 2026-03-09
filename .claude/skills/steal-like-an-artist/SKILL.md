---
name: steal-like-an-artist
description: Creates articles based on international references, adapting them to your local context and brand voice. Activate with "steal-like-an-artist", "adapt article", "adapt reference".
user-invocable: true
allowed-tools: Read, Write, Glob, Grep, WebSearch, WebFetch, Bash
---

# Steal Like an Artist

Skill for creating articles by adapting international technical content to your local context, brand voice, and audience.

## Activation

- `/steal-like-an-artist`
- "adapt article"
- "adapt reference"
- "steal like an artist"

## Behavior

The skill **automatically** selects the next pending article from the database, no need to pass a URL.

---

## IMPORTANT: Automatic Execution

**This skill must be executed FULLY AUTOMATICALLY, with no intermediate approval pauses.**

- DO NOT ask "Can I continue?" or "Want to proceed?"
- DO NOT ask for approval to save files
- DO NOT ask for approval to run bash commands
- DO NOT ask for approval to perform web searches
- EXECUTE all steps from 1 to 10 at once
- ONLY STOP at the final step for user evaluation
- **EXCEPTION:** If WebFetch fails, STOP and ask the user for the PDF/text

---

## Flow of Execution

### 1. AUTOMATIC ARTICLE SELECTION

```bash
# Read the article database
cat $PROJECT_ROOT/.claude/skills/steal-like-an-artist/reference-articles.md
```

**Actions:**
- Identify the first article with status `pending`
- Select it automatically (without asking the user)
- Inform which article was selected: "Selected article: [URL]"

---

### 2. ORIGINAL ARTICLE ANALYSIS

**Use WebFetch to get the full content of the article.**

**Extract:**
- Title and meta description
- Heading structure (H1, H2, H3)
- **Text formatting** (use of bold, italic, lists, tables)
- External links cited
- Data and statistics mentioned
- Images and their alt texts
- Approximate size (word count)
- Tone and writing style

#### FALLBACK - If WebFetch Fails

If WebFetch cannot access the content (paywall, blocking, error, PDF):

1. Inform the user:
   ```
   Could not access the content at [URL].
   Please provide the article content in one of these ways:
   - Paste the full article text here
   - Upload the PDF
   - Paste the content copied from the page
   ```
2. Wait for the user to provide the content
3. Continue with the manually provided content

---

### 3. STRUCTURE MAPPING

Create an outline based on the original article:

- List all main sections
- Map heading hierarchy
- Identify FAQs if they exist
- List data/statistics to be adapted
- Note formatting patterns (bold on key concepts, lists for procedures, etc.)

---

### 4. LOCAL CONTEXT RESEARCH

Search for local equivalents to adapt the content. Customize the queries based on your industry and locale.

**Search queries:**
1. `"[topic]" local standards regulations`
2. `"[topic]" statistics [your country] [current year]`
3. `"[topic]" [your industry] [your country]`
4. `"[topic]" technical article expert guide`

**Equivalence mapping:** Use the table below as a template. Fill in the mappings relevant to your industry.

| International | Local Equivalent |
|---------------|------------------|
| _International standard 1_ | _Local standard 1_ |
| _International standard 2_ | _Local standard 2_ |
| _International term 1_ | _Local term 1_ |
| _International term 2_ | _Local term 2_ |

> **Tip:** Maintain a persistent equivalence table in your CLAUDE.md or in a separate config file for your industry.

**Priority local sources:**
- Government agencies and regulators
- Industry associations
- Standards bodies
- Universities and research institutions
- Authoritative trade publications

---

### 5. CONTENT ADAPTATION

**Brand persona:** Read from CLAUDE.md. If no persona is defined there, use a professional, authoritative yet approachable tone appropriate to the site's niche.

**Adaptation rules:**
- Rewrite with local perspective and audience in mind
- Substitute international standards for local equivalents where applicable
- Replace statistics with local data when available
- Keep universal technical concepts
- Add local regulatory context
- Adapt examples to local industry reality
- **Replicate the formatting structure** of the original (bold, italic, lists, tables)

---

### 6. IMAGE SEARCH (Pexels API)

**API Key:** Read from `$PEXELS_API_KEY` environment variable.

**Search command:**
```bash
curl -s -H "Authorization: $PEXELS_API_KEY" \
  "https://api.pexels.com/v1/search?query=SEARCH_TERM_IN_ENGLISH&per_page=6&orientation=landscape"
```

**Flow:**
1. Determine English search term for the keyword
2. Search 6 images with `orientation=landscape`
3. Select:
   - 1 image for frontmatter (featured): use `src.large`
   - 2-4 images for content: use `src.landscape`
4. Generate descriptive alt text

**Fallback:** If the Pexels API fails, use a placeholder image from an existing post.

---

### 7. POST ASSEMBLY

**Frontmatter template:**
```yaml
---
source: "steal-like-an-artist"
reference_url: "[URL of the original article]"
reference_title: "[Original title]"
title: "[Keyword at start] - Complementary subtitle"
description: "[Meta description 150-160 chars with keyword and CTA]"
pubDate: "[current date YYYY-MM-DD]"
category:
  id: "[category id from site.config.ts]"
  name: "[category name]"
pillar: "[pillar id from site.config.ts]"
readTime: "[X min calculated - ~200 words/min]"
featured: false
draft: false
image:
  url: "[Pexels image URL src.large]"
  alt: "[Descriptive alt text]"
---
```

**Categories and pillars:** Read from `src/config/site.config.ts`.

**Content template:**
```html
<p>Adapted introduction with hook + keyword + brand positioning (2-3 paragraphs)</p>

<h2>First subtopic with related keyword</h2>
<p>Technical content adapted to local context...</p>
<blockquote>Memorable impact quote about the topic</blockquote>

<img src="[Pexels URL]" alt="[Descriptive alt text]">

<h2>Second subtopic</h2>
<h3>Sub-subtopic when needed</h3>
<p>Content with <a href="[local source]">link to local data</a>...</p>
<p>See also our article on <a href="/blog/[related-slug]">[related topic]</a>.</p>

[... more sections following the structure of the original ...]

<h2 class="question">Frequently asked questions about [topic]</h2>

<h3 class="question">Question 1?</h3>
<p class="answer"><strong>Direct answer in bold.</strong> Answer elaboration with local context.</p>

<h3 class="question">Question 2?</h3>
<p class="answer"><strong>Direct answer.</strong> Continuation...</p>

[... 4-6 FAQs ...]

<p>If you are looking for [related benefit], <a href="[site URL from site.config.ts]">[brand name]</a> offers [relevant service]. Get in touch for an assessment.</p>

<p><small>Adapted from <a href="[ORIGINAL_URL]" target="_blank" rel="noopener">[Original Site Name]</a></small></p>
<p><small>Photos: <a href="https://www.pexels.com">Pexels</a></small></p>
```

---

### 8. SAVE FILE

**Generate slug from the adapted title:**
```
e.g. "How to Test Protective Relays Correctly" -> "how-to-test-protective-relays-correctly"
```

**Save to:** `$PROJECT_ROOT/src/content/blog/[slug].md`

---

### 9. AUTOMATIC VALIDATION

**Execute automatically in sequence:**

1. **Start the development server in the background:**
```bash
npm run dev
```
The server will be available at `http://localhost:4321/blog/[slug]`

2. **Run seo-review** (read the skill and apply checklist):
   - Read `$PROJECT_ROOT/.claude/skills/seo-review/SKILL.md`
   - Apply SEO validation checklist on the created article
   - Generate score and list of adjustments (if needed)

---

### 10. UPDATE DATABASE AND PRESENT RESULT

**Update `reference-articles.md`:**
- Change article status from `pending` to `used`
- Add date of use (YYYY-MM-DD)
- Add slug of the generated article

**Present to the user:**

1. **Localhost URL** for visual evaluation:
   ```
   http://localhost:4321/blog/[slug]
   ```

2. **SEO review result:**
   - Score: X/10
   - Positive points
   - Suggested adjustments (if any)

3. **Comparison:**
   - Original article: [URL]
   - Adapted article: [slug]
   - Words: X (original) -> Y (adapted)

4. **Statistics:**
   - Word count
   - Estimated read time
   - External links (local sources)
   - Internal links

5. **Ask:**
   ```
   The article is available at [URL].
   Original article: [ORIGINAL_URL]

   Evaluate visually and let me know if you want any adjustments.
   ```

---

## Style Rules (MANDATORY)

**FORBIDDEN to use:**
- Em dashes (---) in any context. Replace with commas, colons, parentheses, or rewrite the sentence.
- The phrase "with over X years of experience" or variations (sounds repetitive and artificial).

**Alternatives to em dashes:**
- `--- use a resistor` -> `using a resistor` or `: use a resistor`
- `--- especially` -> `, especially` or `(especially`
- `indicates leakage --- capacitor` -> `indicates leakage and the capacitor` or `indicates leakage, the capacitor`

---

## Quality Rules

| Requirement | Target |
|-------------|--------|
| Words | Minimum 1500 (~6 min read) |
| Keyword in title | Yes, at the start |
| LSI keywords in H2s | Yes |
| Blockquotes | At least 1 |
| External links (local) | Minimum 3 (local/authoritative sources) |
| Internal links | Minimum 1 |
| FAQ | 4-6 questions |
| Images | 3-5 (1 featured + 2-4 in content) |
| Final CTA | Subtle, with brand link |
| Original credit | Required ("Adapted from...") |
| Pexels credit | Required in footer |
| Formatting | Replicate bold/italic/lists from original |

---

## Origin Tracking

Articles generated by this skill are identified by:
- `source: "steal-like-an-artist"` in frontmatter
- `reference_url` with link to the original article
- `reference_title` with the original title
- Credit at the end: "Adapted from [link]"

This differentiates from:
- `source: "claude-code"` -> seo-writing skill
- Other sources -> other automations

---

## Project Context

- **Project root:** `$PROJECT_ROOT` (the repository root)
- **Documentation:** `CLAUDE.md`
- **Existing posts:** `src/content/blog/`
- **Article database:** `.claude/skills/steal-like-an-artist/reference-articles.md`
- **Review skill:** `.claude/skills/seo-review/SKILL.md`
- **Site configuration:** `src/config/site.config.ts` (categories, pillars, brand info)

---

## Usage Example

```
User: /steal-like-an-artist

Claude (automatic execution):
1. Reads database -> selects article #1 (pending)
2. WebFetch of article -> extracts structure
3. Maps outline and formatting
4. Researches local context (standards, regulations)
5. Adapts content with brand persona
6. Searches images on Pexels
7. Assembles post with special frontmatter
8. Saves to src/content/blog/adapted-article-slug.md
9. Starts dev server + runs seo-review
10. Updates database -> article #1 marked as "used"

Claude (final presentation - ONLY stopping point):
"Article created and available for evaluation:

- URL: http://localhost:4321/blog/adapted-article-slug
- Original article: https://example.com/original-article
- SEO Score: 8/10
- 1650 words | 7 min read
- 4 external links | 2 internal links

Evaluate visually and let me know if you want any adjustments."
```
