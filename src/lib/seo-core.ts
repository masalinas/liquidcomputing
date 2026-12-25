import {
  getEntryRepositories,
  PHASE_META,
  type CatalogRepository,
  type DocSummary,
  type LabEntry,
  type LabPhase,
} from './catalog-core.ts';

export const SITE_URL = 'https://liquidcomputing.io';
export const SITE_NAME = 'Liquid Computing';
export const AUTHOR_NAME = 'Miguel Salinas Gancedo';
export const DEFAULT_OG_IMAGE = '/og-default.png';
export const DEFAULT_DESCRIPTION =
  'Liquid Computing — An open engineering lab of ideas, proofs of concept, technical documentation, and reusable products.';

export interface MarkdownMirrorInput {
  title: string;
  summary: string;
  route: string;
  body: string;
  kind: 'entry' | 'doc';
  phase?: LabPhase;
  status?: string;
  docKind?: 'topic' | 'project';
  topics?: string[];
  stack?: string[];
  websiteUrl?: string;
  repositories?: CatalogRepository[];
  relatedDocs?: Array<{ title: string; route: string }>;
  parentEntry?: { title: string; route: string };
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface TechArticleJsonLdInput {
  title: string;
  description: string;
  route: string;
  keywords?: string[];
  dateModified?: string;
  image?: string;
}

export function toAbsoluteUrl(pathOrUrl: string, siteUrl = SITE_URL): string {
  const base = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`;
  return new URL(pathOrUrl, base).toString();
}

export function routeToMarkdownPath(route: string): string {
  const normalized = route.replace(/\/+$/, '');
  if (!normalized || normalized === '/') {
    return '/llms.txt';
  }
  return normalized.endsWith('.md') ? normalized : `${normalized}.md`;
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildSitemapXml(routes: string[], siteUrl = SITE_URL): string {
  const uniqueRoutes = Array.from(
    new Set(
      routes.map((route) => {
        if (!route || route === '/') return '/';
        const withLeadingSlash = route.startsWith('/') ? route : `/${route}`;
        return withLeadingSlash.replace(/\/+$/, '');
      }),
    ),
  ).sort((a, b) => {
    if (a === '/') return -1;
    if (b === '/') return 1;
    return a.localeCompare(b);
  });

  const urlNodes = uniqueRoutes
    .map((route) => {
      const loc = escapeXml(toAbsoluteUrl(route, siteUrl));
      return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlNodes,
    '</urlset>',
    '',
  ].join('\n');
}

function cleanProseSegment(segment: string): string {
  let out = segment;

  // Strip top-level ESM import/export lines used in MDX
  out = out.replace(/^[ \t]*import\s+[\s\S]*?from\s+['"][^'"]+['"];?[ \t]*$/gm, '');
  out = out.replace(/^[ \t]*export\s+(?:const|let|var|default|function)\s+[^\n]*$/gm, '');

  // Strip embedded iframes (e.g., inline PDF previews)
  out = out.replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, '');
  out = out.replace(/<iframe\b[^>]*\/>/gi, '');

  // Convert HTML anchor tags to Markdown links while preserving inner text
  out = out.replace(
    /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi,
    (_match, href: string, inner: string) => {
      const label = inner.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
      return label ? `[${label}](${href})` : href;
    },
  );

  // Strip self-closing JSX/HTML media or icon tags (e.g., <Image ... />, <svg ... />)
  out = out.replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, '');
  out = out.replace(/<(?:Image|img)\b[^>]*\/?>/gi, '');

  // Strip layout wrapper tags while preserving inner text
  out = out.replace(
    /<\/?(?:div|span|section|article|header|footer|aside|details|summary|figure|figcaption|p|br)\b[^>]*\/?>/gi,
    '\n',
  );

  // Collapse excessive blank lines
  out = out.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n');

  return out;
}

export function stripMdxForAgents(body: string): string {
  const lines = body.replace(/\r\n/g, '\n').split('\n');
  const outputSegments: string[] = [];
  let proseBuffer: string[] = [];
  let inFence = false;
  let fenceMarker = '';

  const flushProse = () => {
    if (proseBuffer.length === 0) return;
    outputSegments.push(cleanProseSegment(proseBuffer.join('\n')));
    proseBuffer = [];
  };

  for (const line of lines) {
    const trimmed = line.trimStart();
    if (!inFence) {
      const fenceMatch = trimmed.match(/^(`{3,}|~{3,})/);
      if (fenceMatch) {
        flushProse();
        inFence = true;
        fenceMarker = fenceMatch[1][0].repeat(fenceMatch[1].length);
        outputSegments.push(line);
        continue;
      }
      proseBuffer.push(line);
    } else {
      outputSegments.push(line);
      if (trimmed.startsWith(fenceMarker) && trimmed.slice(fenceMarker.length).trim() === '') {
        inFence = false;
        fenceMarker = '';
      }
    }
  }

  flushProse();

  return outputSegments
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function buildMarkdownMirror(input: MarkdownMirrorInput, siteUrl = SITE_URL): string {
  const lines: string[] = [`# ${input.title}`, '', `> ${input.summary}`, ''];

  lines.push(`- **Canonical URL:** ${toAbsoluteUrl(input.route, siteUrl)}`);
  lines.push(`- **Markdown URL:** ${toAbsoluteUrl(routeToMarkdownPath(input.route), siteUrl)}`);

  if (input.kind === 'entry' && input.phase) {
    const meta = PHASE_META[input.phase];
    lines.push(`- **Phase:** ${meta.label} (${meta.category})`);
  } else if (input.kind === 'doc' && input.docKind) {
    lines.push(
      `- **Documentation Kind:** ${input.docKind === 'project' ? 'Project Documentation' : 'Topic Field Manual'}`,
    );
  }

  if (input.status) {
    lines.push(`- **Status:** ${input.status}`);
  }
  if (input.topics && input.topics.length > 0) {
    lines.push(`- **Topics:** ${input.topics.join(', ')}`);
  }
  if (input.stack && input.stack.length > 0) {
    lines.push(`- **Stack:** ${input.stack.join(', ')}`);
  }
  if (input.websiteUrl) {
    lines.push(`- **Website:** ${input.websiteUrl}`);
  }
  if (input.repositories && input.repositories.length > 0) {
    const formattedRepos = input.repositories
      .map((repo) => `[${repo.label}](${repo.url})${repo.role ? ` (${repo.role})` : ''}`)
      .join(', ');
    lines.push(`- **Repositories:** ${formattedRepos}`);
  }
  if (input.parentEntry) {
    lines.push(
      `- **Parent Project:** [${input.parentEntry.title}](${toAbsoluteUrl(input.parentEntry.route, siteUrl)})`,
    );
  }
  if (input.relatedDocs && input.relatedDocs.length > 0) {
    const formattedDocs = input.relatedDocs
      .map((doc) => `[${doc.title}](${toAbsoluteUrl(routeToMarkdownPath(doc.route), siteUrl)})`)
      .join(', ');
    lines.push(`- **Related Docs:** ${formattedDocs}`);
  }

  const normalizedBody = stripMdxForAgents(input.body);
  if (normalizedBody) {
    lines.push('', '---', '', normalizedBody);
  }

  return `${lines.join('\n')}\n`;
}

function formatEntryBullet(entry: LabEntry, siteUrl: string): string {
  const mdUrl = toAbsoluteUrl(routeToMarkdownPath(entry.route), siteUrl);
  const htmlUrl = toAbsoluteUrl(entry.route, siteUrl);
  const repos = getEntryRepositories(entry);
  const parts = [entry.summary];
  if (entry.topics.length > 0) {
    parts.push(`Topics: ${entry.topics.join(', ')}.`);
  }
  if (repos.length > 0) {
    parts.push(`Repos: ${repos.map((r) => `${r.label} (${r.url})`).join(', ')}.`);
  }
  parts.push(`HTML: ${htmlUrl}`);
  return `- [${entry.title}](${mdUrl}): ${parts.join(' ')}`;
}

function formatDocBullet(doc: DocSummary, siteUrl: string): string {
  const mdUrl = toAbsoluteUrl(routeToMarkdownPath(doc.route), siteUrl);
  const htmlUrl = toAbsoluteUrl(doc.route, siteUrl);
  const parts = [doc.summary];
  if (doc.topics.length > 0) {
    parts.push(`Topics: ${doc.topics.join(', ')}.`);
  }
  parts.push(`HTML: ${htmlUrl}`);
  return `- [${doc.title}](${mdUrl}): ${parts.join(' ')}`;
}

export function buildLlmsTxt(
  entries: LabEntry[],
  docs: DocSummary[],
  siteUrl = SITE_URL,
): string {
  const products = entries.filter((e) => e.phase === 'solid');
  const pocs = entries.filter((e) => e.phase === 'liquid');
  const ideas = entries.filter((e) => e.phase === 'vapor');
  const topicDocs = docs.filter((d) => d.docKind === 'topic');
  const projectDocs = docs.filter((d) => d.docKind === 'project');

  const lines: string[] = [
    `# ${SITE_NAME}`,
    '',
    `> ${DEFAULT_DESCRIPTION}`,
    '',
    `Liquid Computing (${siteUrl}) is an open engineering laboratory by ${AUTHOR_NAME} organized across three maturity phases — Vapor (Ideas), Liquid (PoCs), and Solid (Products) — alongside structured Topic Field Manuals and Project Documentation.`,
    '',
    '## Discovery & Corpus',
    '',
    `- [Full Markdown Corpus](${toAbsoluteUrl('/llms-full.txt', siteUrl)}): Consolidated Markdown export of every catalog entry and documentation guide.`,
    `- [XML Sitemap](${toAbsoluteUrl('/sitemap.xml', siteUrl)}): Canonical URL index for all pages.`,
    `- [Catalog Hubs](${toAbsoluteUrl('/', siteUrl)}): Interactive Knowledge Map and browseable hubs at ${toAbsoluteUrl('/products', siteUrl)}, ${toAbsoluteUrl('/pocs', siteUrl)}, ${toAbsoluteUrl('/ideas', siteUrl)}, and ${toAbsoluteUrl('/docs', siteUrl)}.`,
  ];

  if (products.length > 0) {
    lines.push('', '## Solid — Products', '');
    for (const entry of products) {
      lines.push(formatEntryBullet(entry, siteUrl));
    }
  }

  if (pocs.length > 0) {
    lines.push('', '## Liquid — Proofs of Concept (PoCs)', '');
    for (const entry of pocs) {
      lines.push(formatEntryBullet(entry, siteUrl));
    }
  }

  if (ideas.length > 0) {
    lines.push('', '## Vapor — Ideas', '');
    for (const entry of ideas) {
      lines.push(formatEntryBullet(entry, siteUrl));
    }
  }

  if (topicDocs.length > 0) {
    lines.push('', '## Documentation — Topic Field Manual', '');
    for (const doc of topicDocs) {
      lines.push(formatDocBullet(doc, siteUrl));
    }
  }

  if (projectDocs.length > 0) {
    lines.push('', '## Documentation — Project Guides', '');
    for (const doc of projectDocs) {
      lines.push(formatDocBullet(doc, siteUrl));
    }
  }

  return `${lines.join('\n')}\n`;
}

export function buildLlmsFullTxt(documents: MarkdownMirrorInput[], siteUrl = SITE_URL): string {
  const header = [
    `# ${SITE_NAME} — Full Markdown Corpus`,
    '',
    `> ${DEFAULT_DESCRIPTION}`,
    '',
    `- **Site:** ${siteUrl}`,
    `- **Index:** ${toAbsoluteUrl('/llms.txt', siteUrl)}`,
    `- **Documents:** ${documents.length}`,
  ].join('\n');

  const sections = documents.map((doc) => buildMarkdownMirror(doc, siteUrl).trim());
  return `${[header, ...sections].join('\n\n---\n\n')}\n`;
}

export function buildWebsiteJsonLd(siteUrl = SITE_URL): Record<string, unknown> {
  const siteRoot = toAbsoluteUrl('/', siteUrl);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteRoot}#website`,
        url: siteRoot,
        name: SITE_NAME,
        description: DEFAULT_DESCRIPTION,
        inLanguage: 'en',
        publisher: {
          '@id': `${siteRoot}#author`,
        },
      },
      {
        '@type': 'Person',
        '@id': `${siteRoot}#author`,
        name: AUTHOR_NAME,
        url: siteRoot,
        sameAs: ['https://github.com/masalinas'],
      },
    ],
  };
}

export function buildSoftwareJsonLd(
  entry: LabEntry,
  siteUrl = SITE_URL,
  image?: string,
): Record<string, unknown> {
  const repos = getEntryRepositories(entry);
  const url = toAbsoluteUrl(entry.route, siteUrl);
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: entry.title,
    description: entry.summary,
    url,
    author: {
      '@type': 'Person',
      name: AUTHOR_NAME,
    },
    keywords: entry.topics,
    programmingLanguage: entry.stack,
  };

  if (repos.length === 1) {
    schema.codeRepository = repos[0].url;
  } else if (repos.length > 1) {
    schema.codeRepository = repos.map((repo) => repo.url);
  }

  if (entry.websiteUrl) {
    schema.sameAs = entry.websiteUrl;
  }
  if (entry.updatedAt) {
    schema.dateModified = entry.updatedAt;
  }
  if (image) {
    schema.image = toAbsoluteUrl(image, siteUrl);
  }

  return schema;
}

export function buildTechArticleJsonLd(
  input: TechArticleJsonLdInput,
  siteUrl = SITE_URL,
): Record<string, unknown> {
  const url = toAbsoluteUrl(input.route, siteUrl);
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: input.title,
    description: input.description,
    url,
    inLanguage: 'en',
    author: {
      '@type': 'Person',
      name: AUTHOR_NAME,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: toAbsoluteUrl('/', siteUrl),
    },
  };

  if (input.keywords && input.keywords.length > 0) {
    schema.keywords = input.keywords;
  }
  if (input.dateModified) {
    schema.dateModified = input.dateModified;
  }
  if (input.image) {
    schema.image = toAbsoluteUrl(input.image, siteUrl);
  }

  return schema;
}

export function buildBreadcrumbJsonLd(
  items: BreadcrumbItem[],
  siteUrl = SITE_URL,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.url, siteUrl),
    })),
  };
}

export function serializeJsonLd(
  data: Record<string, unknown> | Array<Record<string, unknown>>,
): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
