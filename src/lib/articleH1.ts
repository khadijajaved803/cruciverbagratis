// The finalized articles (content writer skill) carry their own H1 as the
// first element. On the game pages the tool comes first, so the H1 used to
// sit below it. This splits the H1 out of the article HTML so the page can
// render it at the very top and the rest of the article below the tool.
// The article itself is untouched: exactly one H1 per page, same text, same
// order of everything else.

export function splitArticleH1(html: string): { h1: string; rest: string } {
  const m = /<h1[^>]*>[\s\S]*?<\/h1>/.exec(html);
  if (!m || m.index === undefined) return { h1: '', rest: html };
  return {
    h1: m[0],
    rest: `${html.slice(0, m.index)}${html.slice(m.index + m[0].length)}`,
  };
}
