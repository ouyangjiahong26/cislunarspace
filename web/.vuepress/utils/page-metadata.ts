// @ts-expect-error: .mjs sibling provides the runtime implementation; this file owns the types.
import { normalizePageMetadata as normalizePageMetadataImpl } from './page-metadata-core.mjs';
import { classifyPageTemplate } from '../theme/navigation/page-navigation';

export interface PageMetadataFrontmatter {
  title?: unknown;
  description?: unknown;
  image?: unknown;
  layout?: unknown;
  wechatShare?: {
    title?: unknown;
    desc?: unknown;
    image?: unknown;
  };
}

export interface NormalizePageMetadataInput {
  path: string;
  frontmatter: PageMetadataFrontmatter;
  siteBaseUrl?: string;
  pageUrl?: string;
  fallbackTitle?: string;
  fallbackDescription?: string;
}

export type PageMetadataType = 'article' | 'website';

export interface NormalizedShareMetadata {
  title: string;
  description: string;
  image: string;
  url: string;
}

export interface NormalizedPageMetadata {
  title: string;
  description: string;
  image: string;
  siteName: string;
  url: string;
  type: PageMetadataType;
  share: NormalizedShareMetadata;
}

export function normalizePageMetadata(input: NormalizePageMetadataInput): NormalizedPageMetadata {
  const normalized = normalizePageMetadataImpl(input) as NormalizedPageMetadata;
  const type: PageMetadataType =
    classifyPageTemplate(input.path, input.frontmatter as Record<string, unknown>) ===
    'long-article'
      ? 'article'
      : normalized.type;
  return { ...normalized, type };
}
