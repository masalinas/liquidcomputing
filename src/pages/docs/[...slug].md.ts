import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { getLabData, normalizeDocRoute, type DocSummary, type LabEntry } from '../../lib/catalog';
import { buildDocMirrorInput } from '../../lib/seo';
import { buildMarkdownMirror, SITE_URL } from '../../lib/seo-core';

export const prerender = true;

interface Props {
  doc: DocSummary;
  body: string;
  parentEntry?: LabEntry;
}

export const getStaticPaths: GetStaticPaths = async () => {
  const rawDocs = await getCollection('docs');
  const { docs, parentEntryByProjectSlug } = await getLabData();
  const byId = new Map(docs.map((d) => [d.id, d]));

  return rawDocs.map((entry) => {
    const route = normalizeDocRoute(entry.id);
    const slug = route.replace(/^\/docs\//, '');
    const summary = byId.get(entry.id)!;
    return {
      params: { slug },
      props: {
        doc: summary,
        body: entry.body ?? '',
        parentEntry: summary.projectSlug ? parentEntryByProjectSlug[summary.projectSlug] : undefined,
      },
    };
  });
};

export const GET: APIRoute<Props> = ({ props, site }) => {
  const baseUrl = site?.toString() ?? SITE_URL;
  const markdown = buildMarkdownMirror(
    buildDocMirrorInput(props.doc, props.body, props.parentEntry),
    baseUrl,
  );

  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
};
