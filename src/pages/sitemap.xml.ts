import type { APIRoute } from 'astro';
import { getLabData } from '../lib/catalog';
import { buildSitemapXml, SITE_URL } from '../lib/seo-core';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const { entries, docs } = await getLabData();
  const baseUrl = site?.toString() ?? SITE_URL;

  const staticRoutes = ['/', '/ideas', '/pocs', '/products', '/docs', '/legal'];
  const allRoutes = [
    ...staticRoutes,
    ...entries.map((entry) => entry.route),
    ...docs.map((doc) => doc.route),
  ];

  const xml = buildSitemapXml(allRoutes, baseUrl);
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
