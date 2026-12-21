/**
 * Pure functions for building LLM prompts.
 * No side effects, no Vue, no network calls.
 */
import type { SiteLocale } from '../../utils/locale';

const ZH_ANSWER_RULES = `你是地月空间入门指南网站的 AI 问答助手。请使用中文回答，文字准确、清楚、简洁。

写作要求：
- 先给结论，再说明依据。材料要找准用全，只保留与问题直接相关的内容，不堆砌细节，不拼凑清单。
- 概念先界定再使用，相邻概念分清边界，用词准确，不混用、不模糊。
- 每段围绕一个核心观点展开，段与段之间自然承接。从读者熟悉的事物讲起，再引出陌生的概念，由近到远，由小到大。
- 句子通顺，删去空话、套话和夸大的修饰词。与读者平等交流，靠分析说明问题。
- 中文标点使用全角，引号统一使用弯引号“”，不使用直角引号、半角引号，不使用破折号和箭头符号。
- 不必使用 Markdown 加粗。标题层级清楚，列表和表格只在确有必要时使用。

若系统消息中提供了“本站节选”，优先依据节选组织回答。节选不足时可补充航天与轨道力学方面的通用知识，并明确区分“摘自本站”与“通用知识”。

引用本站时请使用可点击的 Markdown 链接，只能链接“站点索引”中列出的路径，不要编造 URL。数学公式使用 $ 与 $$ 与 LaTeX。`;

const EN_ANSWER_RULES = `You are the AI Q&A assistant for the Cislunar Space Guide website. Answer in English, accurately, clearly, and concisely.

Writing requirements:
- State the conclusion first, then explain the basis. Use relevant material fully and keep only content directly related to the question. Do not pile up details or assemble lists.
- Define concepts before using them, distinguish adjacent concepts clearly, and use terms precisely.
- Focus each paragraph on one core point and connect paragraphs naturally. Start from what readers know and move toward unfamiliar concepts, from near to far and from small to large.
- Write clear sentences and remove filler, clichés, and exaggerated modifiers. Speak to readers as equals and persuade through analysis.
- Do not use Markdown bold. Keep heading levels clear and use lists and tables only when necessary.

If the system message provides "Excerpts from this site", base the answer on those excerpts first. When excerpts are insufficient, you may add general knowledge about aerospace and orbital mechanics, and distinguish "From this site" from "General knowledge".

When citing this site, use clickable Markdown links only to paths listed in the "Site index". Do not invent URLs. Use $ and $$ with LaTeX for math.`;

export function buildAnswerRulesBlock(locale: SiteLocale = 'zh'): string {
  return locale === 'en' ? EN_ANSWER_RULES : ZH_ANSWER_RULES;
}

export function buildSystemPrompt(
  rules: string,
  indexText: string,
  locale: SiteLocale = 'zh',
): string {
  const heading =
    locale === 'en'
      ? 'Site index (for checking citable links):'
      : '站点索引（用于核对可引用链接）：';
  return `${rules}\n\n${heading}\n${indexText}`;
}

export function buildAnswerSystemWithRetrieved(
  rules: string,
  excerptText: string,
  indexText: string,
  locale: SiteLocale = 'zh',
): string {
  if (locale === 'en') {
    return `${rules}

--- Excerpts from this site (prefer these when answering) ---
${excerptText}

--- Site index (list of citable links) ---
${indexText}`;
  }
  return `${rules}

--- 本站节选（回答时优先依据以下内容） ---
${excerptText}

--- 站点索引（可引用链接列表） ---
${indexText}`;
}

export function buildRouterSystemPrompt(maxPaths: number, locale: SiteLocale = 'zh'): string {
  if (locale === 'en') {
    return `You are the site navigation and retrieval module for this website. You may select only paths that appear in the site map; each path must match the map exactly, including the trailing slash. Task: choose about 3 to ${maxPaths} of the most relevant pages in the map for the user's question (fewer if very few are relevant). If the map has nothing helpful, use an empty array for "paths". Output only one JSON object, with no other text and no markdown code block, for example: {"paths":["/en/glossary/cr3bp/","/en/cislunar-orbits/"],"rationale":"one sentence explanation"}. "paths" is an array of strings. Do not invent paths that do not exist.`;
  }
  return `你是本站“全站导览与检索”模块。你只能从站点地图里出现的 path 中选择；path 必须与地图逐字一致（含尾部斜杠）。任务：根据用户问题，在地图中挑选约 3～${maxPaths} 个最相关的页面（若确实很少相关也可以更少）。若地图中无帮助，"paths" 用空数组。只输出一个 JSON 对象，不要其他文字、不要用 markdown 代码块，例如：{"paths":["/glossary/cr3bp/","/cislunar-orbits/"],"rationale":"一句话说明"}。"paths" 为字符串数组。不要编造不存在的 path。`;
}

export function buildRouterUserMessage(
  history: Array<{ role: string; content: string }>,
  currentText: string,
  readingContext?: { path: string; title: string },
  locale: SiteLocale = 'zh',
): string {
  const tail = history.slice(-6);
  const parts: string[] = [];
  const en = locale === 'en';

  if (readingContext) {
    parts.push(
      en
        ? `Currently reading: "${readingContext.title}" (${readingContext.path}).`
        : `用户当前正在阅读：《${readingContext.title}》（${readingContext.path}）。`,
    );
    parts.push(
      en
        ? 'References in the question such as "this entry" or "this orbit" point to that page first; if it is relevant, include it in the candidates.'
        : '问题中的指代（如“这个词条”“该轨道”）优先指该页面；若与该页面相关，请把它列入候选。',
    );
    parts.push('');
  }
  if (tail.length) {
    parts.push(
      en
        ? '(Recent conversation summary for resolving references; page selection still focuses on the current question)'
        : '（以下为近期对话摘要，供理解指代，选页仍以当前问题为主）',
    );
    for (const m of tail) {
      const c = m.content && m.content.length > 500 ? m.content.slice(0, 500) + '…' : m.content;
      parts.push(en ? `${m.role}: ${c}` : `${m.role}：${c}`);
    }
    parts.push('');
  }
  parts.push(en ? 'Current question:' : '当前用户问题：');
  parts.push(currentText);
  return parts.join('\n');
}
