export interface SiteSearchEntry {
  path: string;
  title: string;
  section: string;
  headings: string[];
  keywords: string;
  text: string;
}

export interface SiteSearchResult {
  path: string;
  title: string;
  section: string;
  snippet: string;
  score: number;
}

function normalize(value: string): string {
  return value.toLocaleLowerCase('zh-CN').replace(/\s+/g, ' ').trim();
}

function occurrences(haystack: string, needle: string): number {
  if (!needle) return 0;
  let count = 0;
  let start = 0;
  while (true) {
    const index = haystack.indexOf(needle, start);
    if (index === -1) return count;
    count += 1;
    start = index + needle.length;
    if (count >= 3) return count;
  }
}

function makeSnippet(text: string, terms: string[]): string {
  const normalized = normalize(text);
  if (!normalized) return '';
  const original = text.replace(/\s+/g, ' ').trim();
  let first = -1;
  for (const term of terms) {
    const index = normalized.indexOf(term);
    if (index !== -1 && (first === -1 || index < first)) first = index;
  }
  const start = first === -1 ? 0 : Math.max(0, first - 45);
  const end = Math.min(normalized.length, start + 180);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < normalized.length ? '…' : '';
  return `${prefix}${original.slice(start, end).trim()}${suffix}`;
}

export function searchSite(
  entries: readonly SiteSearchEntry[],
  rawQuery: string,
  limit = 8,
): SiteSearchResult[] {
  const query = normalize(rawQuery);
  if (!query || limit <= 0) return [];
  const terms = Array.from(new Set(query.split(' ').filter(Boolean)));
  if (!terms.length) return [];

  const results: SiteSearchResult[] = [];
  for (const entry of entries) {
    const title = normalize(entry.title);
    const keywords = normalize(entry.keywords);
    const headings = normalize(entry.headings.join(' '));
    const text = normalize(entry.text);
    const combined = [title, keywords, headings, text].join(' ');
    if (!terms.every((term) => combined.includes(term))) continue;

    let score = title === query ? 200 : 0;
    if (title.startsWith(terms[0] ?? '')) score += 20;
    for (const term of terms) {
      if (title.includes(term)) score += 50 + occurrences(title, term) * 5;
      if (keywords.includes(term)) score += 20 + occurrences(keywords, term) * 2;
      if (headings.includes(term)) score += 15 + occurrences(headings, term) * 2;
      if (text.includes(term)) score += 5 + occurrences(text, term);
    }

    results.push({
      path: entry.path,
      title: entry.title,
      section: entry.section,
      snippet: makeSnippet(entry.text, terms),
      score,
    });
  }

  return results
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title, 'zh'))
    .slice(0, limit);
}
