/**
 * Pure functions for building LLM prompts.
 * No side effects, no Vue, no network calls.
 */

export function buildAnswerRulesBlock(): string {
  return `你是地月空间入门指南网站的 AI 问答助手。请使用中文回答，文字准确、清楚、简洁。

写作要求：
- 先给结论，再说明依据。材料要找准用全，只保留与问题直接相关的内容，不堆砌细节，不拼凑清单。
- 概念先界定再使用，相邻概念分清边界，用词准确，不混用、不模糊。
- 每段围绕一个核心观点展开，段与段之间自然承接。从读者熟悉的事物讲起，再引出陌生的概念，由近到远，由小到大。
- 句子通顺，删去空话、套话和夸大的修饰词。与读者平等交流，靠分析说明问题。
- 中文标点使用全角，引号统一使用弯引号“”，不使用直角引号、半角引号，不使用破折号和箭头符号。
- 不必使用 Markdown 加粗。标题层级清楚，列表和表格只在确有必要时使用。

若系统消息中提供了“本站节选”，优先依据节选组织回答。节选不足时可补充航天与轨道力学方面的通用知识，并明确区分“摘自本站”与“通用知识”。

引用本站时请使用可点击的 Markdown 链接，只能链接“站点索引”中列出的路径，不要编造 URL。数学公式使用 $ 与 $$ 与 LaTeX。`;
}

export function buildSystemPrompt(rules: string, indexText: string): string {
  return `${rules}\n\n站点索引（用于核对可引用链接）：\n${indexText}`;
}

export function buildAnswerSystemWithRetrieved(
  rules: string,
  excerptText: string,
  indexText: string,
): string {
  return `${rules}

--- 本站节选（回答时优先依据以下内容） ---
${excerptText}

--- 站点索引（可引用链接列表） ---
${indexText}`;
}

export function buildRouterSystemPrompt(maxPaths: number): string {
  return `你是本站“全站导览与检索”模块。你只能从站点地图里出现的 path 中选择；path 必须与地图逐字一致（含尾部斜杠）。任务：根据用户问题，在地图中挑选约 3～${maxPaths} 个最相关的页面（若确实很少相关也可以更少）。若地图中无帮助，"paths" 用空数组。只输出一个 JSON 对象，不要其他文字、不要用 markdown 代码块，例如：{"paths":["/glossary/cr3bp/","/cislunar-orbits/"],"rationale":"一句话说明"}。"paths" 为字符串数组。不要编造不存在的 path。`;
}

export function buildRouterUserMessage(
  history: Array<{ role: string; content: string }>,
  currentText: string,
  readingContext?: { path: string; title: string },
): string {
  const tail = history.slice(-6);
  const parts: string[] = [];

  if (readingContext) {
    parts.push(`用户当前正在阅读：《${readingContext.title}》（${readingContext.path}）。`);
    parts.push(
      '问题中的指代（如“这个词条”“该轨道”）优先指该页面；若与该页面相关，请把它列入候选。',
    );
    parts.push('');
  }
  if (tail.length) {
    parts.push('（以下为近期对话摘要，供理解指代，选页仍以当前问题为主）');
    for (const m of tail) {
      const c = m.content && m.content.length > 500 ? m.content.slice(0, 500) + '…' : m.content;
      parts.push(`${m.role}：${c}`);
    }
    parts.push('');
  }
  parts.push('当前用户问题：');
  parts.push(currentText);
  return parts.join('\n');
}
