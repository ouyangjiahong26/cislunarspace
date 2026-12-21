/**
 * ChatIndexIntake: builds the hierarchical AI chat index from GlossaryScan.
 */
import {
  glossaryCategories,
  glossaryCategoriesEn,
} from '../taxonomy/adapters/glossary-categories.js';
import type { GlossaryScan, ChatIndexCategory, ChatIndexEntry } from '../sidebar/types.ts';
import type { SiteLocale } from '../utils/locale.ts';
import { buildSectionChatIndexCategories } from '../taxonomy/adapters/chat-index-sections.js';

export function buildChatIndexIntake(
  scan: GlossaryScan,
  locale: SiteLocale = 'zh',
): ChatIndexCategory[] {
  const categories: ChatIndexCategory[] = [];
  const categoryList = locale === 'en' ? glossaryCategoriesEn : glossaryCategories;

  const byCategory = new Map<string, ChatIndexEntry[]>();
  for (const entry of scan.entries) {
    const catSlug = entry.category.slug;
    if (!byCategory.has(catSlug)) byCategory.set(catSlug, []);
    byCategory.get(catSlug)!.push({ path: entry.path, title: entry.title });
  }

  for (const catMeta of categoryList) {
    const catEntries = byCategory.get(catMeta.slug) || [];
    if (catEntries.length > 0) {
      categories.push({ category: catMeta.label, entries: catEntries });
    }
  }

  categories.push(...buildSectionChatIndexCategories(undefined, locale));

  return categories;
}
