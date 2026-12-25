import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { getLabData, normalizeSlug, type LabEntry } from '../../lib/catalog';
import { buildEntryMirrorInput } from '../../lib/seo';
import { buildMarkdownMirror, SITE_URL } from '../../lib/seo-core';

export const prerender = true;

interface Props {
  entry: LabEntry;
  body: string;
}

export const getStaticPaths: GetStaticPaths = async () => {
  const collection = await getCollection('products');
  const { entries } = await getLabData();
  const bySlug = new Map(entries.filter((e) => e.phase === 'solid').map((e) => [e.slug, e]));

  return collection.map((doc) => {
    const slug = normalizeSlug(doc.id);
    return {
      params: { slug },
      props: {
        entry: bySlug.get(slug)!,
        body: doc.body ?? '',
      },
    };
  });
};

export const GET: APIRoute<Props> = ({ props, site }) => {
  const baseUrl = site?.toString() ?? SITE_URL;
  const markdown = buildMarkdownMirror(buildEntryMirrorInput(props.entry, props.body), baseUrl);

  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
};
