export interface FAQItem {
  question: string;
  answer: string;
}

function stripHTML(html: string): string {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractFAQ(body: string): FAQItem[] {
  const items: FAQItem[] = [];

  // Pattern A: <h3 class="question">...</h3><p class="answer">...</p> (22 posts)
  const patternA = /<h3\s+class="question">(.*?)<\/h3>\s*<p\s+class="answer">(.*?)<\/p>/gs;
  let match: RegExpExecArray | null;

  while ((match = patternA.exec(body)) !== null) {
    const question = stripHTML(match[1]);
    const answer = stripHTML(match[2]);
    if (question && answer) {
      items.push({ question, answer });
    }
  }

  if (items.length > 0) return items;

  // Pattern B: <h3><strong>Question?</strong></h3><p>...</p> (3 posts without classes)
  // Only match after the FAQ heading to avoid capturing regular content h3s
  const faqSectionMatch = body.match(/<h2><strong>Perguntas frequentes[^<]*<\/strong><\/h2>(.*)/s);
  if (faqSectionMatch) {
    const faqSection = faqSectionMatch[1];
    const patternB = /<h3><strong>(.*?)<\/strong><\/h3>\s*<p>(.*?)<\/p>/gs;

    while ((match = patternB.exec(faqSection)) !== null) {
      const question = stripHTML(match[1]);
      const answer = stripHTML(match[2]);
      if (question && answer) {
        items.push({ question, answer });
      }
    }
  }

  return items;
}
