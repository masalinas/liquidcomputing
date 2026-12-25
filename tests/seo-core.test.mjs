import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBreadcrumbJsonLd,
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildMarkdownMirror,
  buildSitemapXml,
  buildSoftwareJsonLd,
  buildTechArticleJsonLd,
  buildWebsiteJsonLd,
  routeToMarkdownPath,
  serializeJsonLd,
  stripMdxForAgents,
  toAbsoluteUrl,
} from '../src/lib/seo-core.ts';
import { buildCatalogProjection } from '../src/lib/catalog-core.ts';

test('buildSitemapXml generates valid Sitemaps 0.9 XML with deduplicated canonical URLs', () => {
  const xml = buildSitemapXml(['/products/docketeer/', '/', '/docs', '/products/docketeer']);
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(xml, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.match(xml, /<loc>https:\/\/liquidcomputing\.io\/<\/loc>/);
  assert.match(xml, /<loc>https:\/\/liquidcomputing\.io\/products\/docketeer<\/loc>/);
  const matches = xml.match(/\/products\/docketeer<\/loc>/g) ?? [];
  assert.equal(matches.length, 1);
});

test('stripMdxForAgents removes imports, iframes, and HTML wrappers while preserving fenced code blocks', () => {
  const mdx = `
import { Image } from 'astro:assets';
import hero from './hero.png';

## Architecture

<div class="card">
  <a href="/docs/manual.pdf">Download PDF</a>
  <iframe src="/docs/manual.pdf"></iframe>
</div>

\`\`\`text
+--------+     +--------+
| Client | --> | Server |
+--------+     +--------+
\`\`\`
`;

  const cleaned = stripMdxForAgents(mdx);
  assert.doesNotMatch(cleaned, /import\s+\{/);
  assert.doesNotMatch(cleaned, /<iframe/i);
  assert.doesNotMatch(cleaned, /<div/i);
  assert.match(cleaned, /\[Download PDF\]\(\/docs\/manual\.pdf\)/);
  assert.match(cleaned, /\| Client \| --> \| Server \|/);
});

test('buildMarkdownMirror and buildLlmsTxt/FullTxt format catalog entries and docs cleanly', () => {
  const projection = buildCatalogProjection(
    [
      {
        slug: 'docketeer',
        title: 'docketeer',
        summary: 'Horizontally scalable Private RAG platform.',
        phase: 'solid',
        topics: ['AI & RAG', 'Architecture'],
        stack: ['Python', 'Kubernetes'],
        repositories: [
          { label: 'Backend', url: 'https://github.com/masalinas/docketeer/tree/master/docketeer-backend' },
          { label: 'Frontend', url: 'https://github.com/masalinas/docketeer/tree/master/docketeer-frontend' },
        ],
        status: 'active',
        relatedDocs: ['/docs/projects/docketeer/architecture-and-delivery'],
        featured: true,
      },
    ],
    [
      {
        id: 'projects/docketeer/architecture-and-delivery.mdx',
        route: '/docs/projects/docketeer/architecture-and-delivery',
        title: 'docketeer Architecture & Delivery Guide',
        summary: 'Technical manual and Helm + KEDA deployment runbook.',
        docKind: 'project',
        projectSlug: 'docketeer',
        order: 1,
        topics: ['AI & RAG', 'Kubernetes & DevOps'],
      },
    ],
  );

  const llms = buildLlmsTxt(projection.entries, projection.docs);
  assert.match(llms, /# Liquid Computing/);
  assert.match(llms, /https:\/\/liquidcomputing\.io\/products\/docketeer\.md/);
  assert.match(
    llms,
    /https:\/\/liquidcomputing\.io\/docs\/projects\/docketeer\/architecture-and-delivery\.md/,
  );

  const mirror = buildMarkdownMirror({
    title: 'docketeer',
    summary: 'Horizontally scalable Private RAG platform.',
    route: '/products/docketeer',
    body: '## Overview\n\nCluster-ready Private RAG.',
    kind: 'entry',
    phase: 'solid',
    topics: ['AI & RAG'],
    stack: ['Python'],
  });
  assert.match(mirror, /^# docketeer/);
  assert.match(mirror, /Canonical URL:\*\* https:\/\/liquidcomputing\.io\/products\/docketeer/);
  assert.match(mirror, /Cluster-ready Private RAG\./);

  const full = buildLlmsFullTxt([
    {
      title: 'docketeer',
      summary: 'Horizontally scalable Private RAG platform.',
      route: '/products/docketeer',
      body: 'Body text',
      kind: 'entry',
      phase: 'solid',
    },
  ]);
  assert.match(full, /# Liquid Computing — Full Markdown Corpus/);
  assert.match(full, /Documents:\*\* 1/);
});

test('Schema.org JSON-LD builders and serializer emit valid, script-safe JSON-LD', () => {
  const website = buildWebsiteJsonLd();
  assert.equal(website['@context'], 'https://schema.org');
  assert.equal(Array.isArray(website['@graph']), true);

  const software = buildSoftwareJsonLd({
    slug: 'docketeer',
    title: 'docketeer',
    summary: 'Scalable Private RAG',
    phase: 'solid',
    topics: ['AI & RAG'],
    stack: ['Python', 'Kubernetes'],
    repositories: [
      { label: 'Backend', url: 'https://github.com/masalinas/docketeer/tree/master/docketeer-backend' },
      { label: 'Store', url: 'https://github.com/masalinas/docketeer/tree/master/docketeer-store' },
    ],
    status: 'active',
    relatedDocs: [],
    featured: true,
    route: '/products/docketeer',
    linkedDocs: [],
  });
  assert.equal(software['@type'], 'SoftwareSourceCode');
  assert.deepEqual(software.codeRepository, [
    'https://github.com/masalinas/docketeer/tree/master/docketeer-backend',
    'https://github.com/masalinas/docketeer/tree/master/docketeer-store',
  ]);

  const article = buildTechArticleJsonLd({
    title: 'Spring Guide',
    description: 'Architecture guide',
    route: '/docs/architecture/spring-boot-microservices-guide',
    keywords: ['Architecture'],
  });
  assert.equal(article['@type'], 'TechArticle');

  const breadcrumbs = buildBreadcrumbJsonLd([
    { name: 'Lab Index', url: '/' },
    { name: 'Products', url: '/products' },
    { name: 'docketeer', url: '/products/docketeer' },
  ]);
  assert.equal(breadcrumbs['@type'], 'BreadcrumbList');

  const serialized = serializeJsonLd({ title: '</script><script>alert(1)</script>' });
  assert.doesNotMatch(serialized, /<\/script>/);
  assert.equal(routeToMarkdownPath('/products/docketeer/'), '/products/docketeer.md');
  assert.equal(toAbsoluteUrl('/og-default.png'), 'https://liquidcomputing.io/og-default.png');
});
