import { getCollection } from 'astro:content';
import {
  getEntryRepositories,
  getLabData,
  normalizeDocRoute,
  normalizeSlug,
  type DocSummary,
  type LabEntry,
} from './catalog';
import { type MarkdownMirrorInput } from './seo-core';

export function buildEntryMirrorInput(entry: LabEntry, body: string): MarkdownMirrorInput {
  return {
    title: entry.title,
    summary: entry.summary,
    route: entry.route,
    body,
    kind: 'entry',
    phase: entry.phase,
    status: entry.status,
    topics: entry.topics,
    stack: entry.stack,
    websiteUrl: entry.websiteUrl,
    repositories: getEntryRepositories(entry),
    relatedDocs: entry.linkedDocs.map((doc) => ({ title: doc.title, route: doc.route })),
  };
}

export function buildDocMirrorInput(
  doc: DocSummary,
  body: string,
  parentEntry?: LabEntry,
): MarkdownMirrorInput {
  const repositories = parentEntry
    ? getEntryRepositories(parentEntry)
    : doc.repoUrl
      ? [{ label: 'GitHub', url: doc.repoUrl }]
      : [];

  return {
    title: doc.title,
    summary: doc.summary,
    route: doc.route,
    body,
    kind: 'doc',
    docKind: doc.docKind,
    topics: doc.topics,
    repositories,
    parentEntry: parentEntry ? { title: parentEntry.title, route: parentEntry.route } : undefined,
  };
}

export async function getAllMarkdownMirrorInputs(): Promise<MarkdownMirrorInput[]> {
  const [{ entries, docs, parentEntryByProjectSlug }, ideas, pocs, products, rawDocs] =
    await Promise.all([
      getLabData(),
      getCollection('ideas'),
      getCollection('pocs'),
      getCollection('products'),
      getCollection('docs'),
    ]);

  const bodyByRoute = new Map<string, string>();
  for (const item of ideas) {
    bodyByRoute.set(`/ideas/${normalizeSlug(item.id)}`, item.body ?? '');
  }
  for (const item of pocs) {
    bodyByRoute.set(`/pocs/${normalizeSlug(item.id)}`, item.body ?? '');
  }
  for (const item of products) {
    bodyByRoute.set(`/products/${normalizeSlug(item.id)}`, item.body ?? '');
  }
  for (const item of rawDocs) {
    bodyByRoute.set(normalizeDocRoute(item.id), item.body ?? '');
  }

  const entryInputs = entries.map((entry) =>
    buildEntryMirrorInput(entry, bodyByRoute.get(entry.route) ?? ''),
  );
  const docInputs = docs.map((doc) =>
    buildDocMirrorInput(
      doc,
      bodyByRoute.get(doc.route) ?? '',
      doc.projectSlug ? parentEntryByProjectSlug[doc.projectSlug] : undefined,
    ),
  );

  return [...entryInputs, ...docInputs];
}
