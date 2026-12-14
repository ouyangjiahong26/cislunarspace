import type { Page, Plugin } from 'vuepress';
import { classifyPageTemplate } from './theme/navigation/page-navigation';

type TemplatePage = Pick<Page, 'path' | 'frontmatter'>;

export function applyPageTemplateClass(page: TemplatePage): void {
  const frontmatter = page.frontmatter as Record<string, unknown>;
  const kind = classifyPageTemplate(page.path, frontmatter);
  const templateClass = `page-template-${kind}`;
  const classes = String(frontmatter.pageClass ?? '')
    .split(/\s+/)
    .filter(Boolean);
  if (!classes.includes(templateClass)) classes.push(templateClass);
  frontmatter.pageClass = classes.join(' ');
}

const readingTemplatePlugin: Plugin = {
  name: 'cislunar-reading-template',
  extendsPage(page) {
    applyPageTemplateClass(page);
  },
};

export default readingTemplatePlugin;
