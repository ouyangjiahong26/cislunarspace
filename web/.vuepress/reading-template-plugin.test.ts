import { describe, expect, it } from 'vitest';
import { applyPageTemplateClass } from './reading-template-plugin';

describe('reading template plugin', () => {
  it('adds the classified template class while preserving existing page classes', () => {
    const page = {
      path: '/cislunar-orbits/nrho/l1-nrho/',
      frontmatter: { pageClass: 'custom-page' },
    };

    applyPageTemplateClass(page as never);

    expect(page.frontmatter.pageClass).toBe('custom-page page-template-long-article');
  });

  it('does not duplicate the template class on repeated application', () => {
    const page = {
      path: '/cislunar-orbits/',
      frontmatter: { pageClass: 'page-template-section-index' },
    };

    applyPageTemplateClass(page as never);

    expect(page.frontmatter.pageClass).toBe('page-template-section-index');
  });

  it('classifies tool and glossary pages', () => {
    const toolPage = { path: '/research-frontiers/publications/', frontmatter: {} };
    const glossaryPage = {
      path: '/glossary/fundamentals/inertial-reference-frames/',
      frontmatter: {},
    };

    applyPageTemplateClass(toolPage as never);
    applyPageTemplateClass(glossaryPage as never);

    expect(toolPage.frontmatter.pageClass).toBe('page-template-tool-page');
    expect(glossaryPage.frontmatter.pageClass).toBe('page-template-glossary-entry');
  });
});
