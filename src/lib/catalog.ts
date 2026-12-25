import { getCollection } from 'astro:content';
import {
  buildCatalogProjection,
  getEntryRepositories,
  normalizeDocRoute,
  normalizeSlug,
  PHASE_META,
  type CatalogRepository,
  type DocSummary,
  type LabEntry,
  type LabPhase,
  type RawCatalogEntry,
} from './catalog-core';

export { getEntryRepositories, PHASE_META, normalizeDocRoute, normalizeSlug };
export type { CatalogRepository, DocSummary, LabEntry, LabPhase };

export async function getLabData() {
  const [ideas, pocs, products, rawDocs] = await Promise.all([
    getCollection('ideas'),
    getCollection('pocs'),
    getCollection('products'),
    getCollection('docs'),
  ]);

  const docs: DocSummary[] = rawDocs.map((doc) => ({
    id: doc.id,
    route: normalizeDocRoute(doc.id),
    title: doc.data.title,
    summary: doc.data.summary,
    docKind: doc.data.docKind,
    topic: doc.data.topic,
    projectSlug: doc.data.projectSlug,
    order: doc.data.order,
    topics: doc.data.topics,
    repoUrl: doc.data.repoUrl,
  }));

  const rawEntries: RawCatalogEntry[] = [
    ...ideas.map((e) => ({ ...e.data, slug: normalizeSlug(e.id) })),
    ...pocs.map((e) => ({ ...e.data, slug: normalizeSlug(e.id) })),
    ...products.map((e) => ({ ...e.data, slug: normalizeSlug(e.id) })),
  ];

  return buildCatalogProjection(rawEntries, docs);
}
