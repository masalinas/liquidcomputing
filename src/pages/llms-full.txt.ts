import type { APIRoute } from 'astro';
import { getAllMarkdownMirrorInputs } from '../lib/seo';
import { buildLlmsFullTxt, SITE_URL } from '../lib/seo-core';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const documents = await getAllMarkdownMirrorInputs();
  const baseUrl = site?.toString() ?? SITE_URL;
  const content = buildLlmsFullTxt(documents, baseUrl);

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
