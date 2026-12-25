import type { APIRoute } from 'astro';
import { getLabData } from '../lib/catalog';
import { buildLlmsTxt, SITE_URL } from '../lib/seo-core';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const { entries, docs } = await getLabData();
  const baseUrl = site?.toString() ?? SITE_URL;
  const content = buildLlmsTxt(entries, docs, baseUrl);

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
