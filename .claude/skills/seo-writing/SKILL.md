---
name: seo-writing
description: Generates SEO-optimized blog articles with strategic analysis and images. Use with a keyword. Activate with "seo-writing", "create article", "write post", "new SEO post".
user-invocable: true
allowed-tools: Read, Write, Glob, Grep, WebSearch, Bash
---

# SEO Writing

Skill for automated creation of SEO-optimized articles, using Salience Score, NLP, and LSI Keywords concepts.

## Activation

- `/seo-writing "keyword"`
- "create article about [topic]"
- "write post about [topic]"
- "new SEO post"

## Argument

The skill receives a **primary keyword** as argument:
```
/seo-writing "preventive maintenance best practices"
```

---

## IMPORTANT: Automatic Execution

**This skill must be executed FULLY AUTOMATICALLY, with no intermediate approval pauses.**

- DO NOT ask "Can I continue?" or "Want to proceed?"
- DO NOT ask for approval to save files
- DO NOT ask for approval to run bash commands
- DO NOT ask for approval to perform web searches
- EXECUTE all steps from 1 to 9 at once
- ONLY STOP at step 10 (Final Presentation) for user evaluation

**Ideal flow:** User triggers the skill -> Claude executes EVERYTHING automatically -> Presents final result with localhost open -> User evaluates and approves or requests adjustments.

---

## Flow of Execution

### 1. STRATEGIC ANALYSIS

Analyze the context automatically:

```bash
# List existing posts
ls -la $PROJECT_ROOT/src/content/blog/
```

**Check:**
- Which keywords are already covered
- Post distribution by category
- Interlinking opportunities (related posts)
- Content gaps

**Categories:** Read from `src/config/site.config.ts` — the categories array contains all valid category IDs, names, and descriptions.

---

### 2. WEB RESEARCH

Perform multiple searches automatically to find quality sources:

**Search queries:**
1. `"[keyword]" technical guide`
2. `"[keyword]" statistics [current year]`
3. `"[keyword]" standards regulations`
4. `"[keyword]" expert article`

**Valid source types (priority):**
- **High**: Government agencies, standards bodies, industry associations, universities, scientific articles
- **Medium**: Trade publications, major manufacturers, specialized blogs
- **Low**: Wikipedia (with good references)

**Quality criteria:**
- Authoritative domain (.gov, .edu, .org)
- Updated content (last 3 years)
- HTTPS
- Verifiable technical information

**Goal:** Select 4-6 high-quality external links to insert in the text.

---

### 3. KEYWORD ANALYSIS

Automatically identify:
- **Search intent**: informational, transactional, navigational
- **LSI Keywords**: semantically related terms
- **Volume/competition**: if available via research

---

### 4. STRUCTURE GENERATION (Outline)

Create structure with strategic H2s and H3s:

```
H1: [Keyword at start] - Complementary subtitle (max 60 chars)

H2: [Introductory section with related keyword]
  - 3-4 paragraphs
  - Memorable blockquote

H2: [Main technical section]
  H3: [Subtopic 1]
  H3: [Subtopic 2]
  - External links to sources

H2: [Recommendations/procedures section]
  - Practical lists
  - Real examples

H2: [Compliance/standards section]
  - Technical references (relevant standards)

H2: [Benefits/Conclusion]

H2 class="question": Frequently asked questions about [topic]
  H3 class="question": Question 1?
  H3 class="question": Question 2?
  ... (4-6 FAQs)

CTA + Pexels Credit
```

---

### 5. SECTION GENERATION

For each section, apply:

**Brand persona:** Read from CLAUDE.md. If no persona is defined there, use a professional, authoritative yet approachable tone appropriate to the site's niche.

**SEO techniques:**
- **Salience Score**: Keyword in prominent positions (start of paragraphs, H2s)
- **LSI Keywords**: Insert semantically related terms naturally
- **Density**: 1-2% of the primary keyword in total text

**Mandatory elements:**
- Practical examples from the industry
- Memorable blockquotes between sections
- External links to researched sources (descriptive anchor text)
- Internal links to related posts: `/blog/[slug]`
- Subtle brand mention (read brand name from `src/config/site.config.ts`)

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
source: "claude-code"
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
<p>Introduction with hook + keyword + brand positioning (2-3 paragraphs)</p>

<h2>First subtopic with related keyword</h2>
<p>Technical content with practical examples...</p>
<blockquote>Memorable impact quote about the topic</blockquote>

<img src="[Pexels URL]" alt="[Descriptive alt text]">

<h2>Second subtopic</h2>
<h3>Sub-subtopic when needed</h3>
<p>Content with <a href="[external source]">link to data</a>...</p>
<p>See also our article on <a href="/blog/[related-slug]">[related topic]</a>.</p>

[... more sections ...]

<h2 class="question">Frequently asked questions about [topic]</h2>

<h3 class="question">Question 1?</h3>
<p class="answer"><strong>Direct answer in bold.</strong> Answer elaboration with more details and technical context.</p>

<h3 class="question">Question 2?</h3>
<p class="answer"><strong>Direct answer.</strong> Continuation...</p>

[... 4-6 FAQs ...]

<p>If you are looking for [related benefit], <a href="[site URL from site.config.ts]">[brand name]</a> offers [relevant service]. Get in touch for an assessment.</p>

<p><small>Photos: <a href="https://www.pexels.com">Pexels</a></small></p>
```

---

### 8. SAVE FILE

**Save automatically** (without asking for approval):

```bash
# Generate slug from the keyword
# E.g. "preventive maintenance best practices" -> "preventive-maintenance-best-practices"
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

### 10. FINAL PRESENTATION (ONLY STOPPING POINT)

**THIS is the only moment to stop and wait for the user.**

Present to the user with everything ready for evaluation:

1. **Localhost URL** for visual evaluation:
   ```
   http://localhost:4321/blog/[slug]
   ```

2. **SEO review result:**
   - Score: X/10
   - Positive points
   - Suggested adjustments (if any)

3. **Article statistics:**
   - Word count
   - Estimated read time
   - External links inserted (list)
   - Internal links (list)
   - Chosen category/pillar and justification

4. **Ask:**
   - "The article is available at [URL]. Evaluate visually and let me know if you want any adjustments."

**If the user requests adjustments:**
- Apply corrections to the file
- Dev server is already running, so changes reflect automatically
- Run seo-review again if necessary
- Present new version

---

## Quality Rules

| Requirement | Target |
|-------------|--------|
| Words | Minimum 1500 (~6 min read) |
| Keyword in title | Yes, at the start |
| LSI keywords in H2s | Yes |
| Blockquotes | At least 1 |
| External links | Minimum 3 (diverse sources) |
| Internal links | Minimum 1 |
| FAQ | 4-6 questions |
| Images | 3-5 (1 featured + 2-4 in content) |
| Final CTA | Subtle, with brand link |
| Pexels credit | Required in footer |

---

## Mandatory Style Rules

**NEVER use the following elements in the text:**

| Forbidden | Reason | Alternative |
|-----------|--------|-------------|
| Em dashes (---) | Editorial style | Use commas, parentheses, or periods |
| "X years of experience" | Corporate cliche | Omit or use "in practice" |
| "Over the course of..." | Vague expression | Get straight to the point |

**Correction examples:**
- BAD: "in medium voltage --- typically 13.8 kV ---"
- GOOD: "in medium voltage (typically 13.8 kV)"

- BAD: "Over the course of 15 years of experience, we learned..."
- GOOD: "In practice, the technical knowledge..."

---

## Project Context

- **Project root:** `$PROJECT_ROOT` (the repository root)
- **Documentation:** `CLAUDE.md`
- **Existing posts:** `src/content/blog/`
- **Site configuration:** `src/config/site.config.ts` (categories, pillars, brand info)
- **Review skill:** `.claude/skills/seo-review/SKILL.md`

---

## Usage Example

```
User: /seo-writing "preventive maintenance best practices"

Claude (automatic execution without pauses):
1. Analyzes existing posts -> identifies opportunity
2. Researches web sources -> selects 5 links
3. Analyzes keyword and LSI
4. Creates outline with strategic H2s
5. Generates complete content
6. Searches images on Pexels
7. Assembles post with frontmatter
8. Saves to src/content/blog/preventive-maintenance-best-practices.md
9. Starts dev server + runs seo-review

Claude (final presentation - ONLY stopping point):
"Article created and available for evaluation:
- URL: http://localhost:4321/blog/preventive-maintenance-best-practices
- SEO Score: 9/10
- 1850 words | 8 min read
- 5 external links | 2 internal links

Evaluate visually and let me know if you want any adjustments."
```
