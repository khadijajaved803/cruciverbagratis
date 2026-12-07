// The finalized articles (content writer skill) end with a "Domande
// frequenti" section: bold questions (or H3 questions in the batch-3
// catena/cinque-indizi articles, or inline bold questions with the answer
// in the same paragraph in chi-siamo) followed by answer paragraphs. This
// splits that section out of the article HTML so the page can render it as
// a proper accordion instead of plain text. The article itself is untouched:
// the questions and answers are the verified article text, just presented
// differently, and the section id is kept so any #faq anchor still resolves.

export interface FaqItem {
  q: string;
  /** Answer HTML (one or more paragraphs, may contain links). */
  a: string;
}

const FAQ_HEADING = /<h2 id="(faq|domande-frequenti|domande-risposte)">[^<]*<\/h2>/;

export function splitArticleFaq(html: string): {
  items: FaqItem[];
  rest: string;
  sectionId: string;
} {
  const m = FAQ_HEADING.exec(html);
  if (!m || m.index === undefined) return { items: [], rest: html, sectionId: 'faq' };
  const sectionId = m[1];
  const sectionStart = m.index;
  // The FAQ section runs to the end of the article, or to the next H2.
  const after = html.slice(m.index + m[0].length);
  const nextH2 = after.search(/<h2[\s>]/);
  const section = nextH2 === -1 ? after : after.slice(0, nextH2);
  const tail = nextH2 === -1 ? '' : after.slice(nextH2);

  const items: FaqItem[] = [];
  // Questions are <p><strong>...?</strong></p> (batch 1/2 articles),
  // <p><strong>...?</strong> answer...</p> with the answer in the same
  // paragraph (chi-siamo), or <h3>...?</h3> (batch 3: catena-di-parole,
  // cinque-indizi; privacy, termini, disclaimer); the answer is the
  // following <p>...</p> blocks up to the next question. The inline form
  // requires a trailing "?" in the <strong> text so a bold lead-in inside
  // an answer paragraph is never mistaken for a question. Only H3s inside
  // the FAQ section are treated as questions; H3 subsections in the article
  // body are outside this section and untouched.
  const re = /<p><strong>([\s\S]*?)<\/strong><\/p>|<h3[^>]*>([\s\S]*?)<\/h3>|<p><strong>([\s\S]*?\?)<\/strong>([\s\S]*?)<\/p>|<p>([\s\S]*?)<\/p>/g;
  let match: RegExpExecArray | null;
  let current: FaqItem | null = null;
  while ((match = re.exec(section)) !== null) {
    if (match[1] !== undefined) {
      current = { q: match[1].trim(), a: '' };
      items.push(current);
    } else if (match[2] !== undefined) {
      current = { q: stripHtml(match[2]).trim(), a: '' };
      items.push(current);
    } else if (match[3] !== undefined) {
      current = { q: match[3].trim(), a: `<p>${match[4].trim()}</p>` };
      items.push(current);
    } else if (current && match[5] !== undefined) {
      current.a += `<p>${match[5]}</p>`;
    }
  }

  return { items, rest: `${html.slice(0, sectionStart)}${tail}`, sectionId };
}

export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

/** FAQPage structured data for the visible accordion. */
export function faqSchema(items: FaqItem[]): object | undefined {
  if (items.length === 0) return undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: stripHtml(it.a) },
    })),
  };
}
