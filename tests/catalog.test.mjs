import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCatalogProjection,
  getEntryRepositories,
  normalizeDocRoute,
  slugifyTopic,
} from '../src/lib/catalog-core.ts';

test('normalizeDocRoute strips topics prefix and extensions cleanly', () => {
  assert.equal(
    normalizeDocRoute('topics/iam-security/oauth2-token-exchange.mdx'),
    '/docs/iam-security/oauth2-token-exchange',
  );
  assert.equal(
    normalizeDocRoute('projects/poc-keycloak-token-exchange/getting-started.mdx'),
    '/docs/projects/poc-keycloak-token-exchange/getting-started',
  );
  assert.equal(
    normalizeDocRoute('projects/node-red-contrib-ccxt/index.mdx'),
    '/docs/projects/node-red-contrib-ccxt',
  );
});

test('buildCatalogProjection computes phase counts, bidirectional links, and graph edges', () => {
  const projection = buildCatalogProjection(
    [
      {
        slug: 'agentic-ops',
        title: 'Agentic Ops Runbooks',
        summary: 'Concept for self-healing cluster runbooks.',
        phase: 'vapor',
        topics: ['Kubernetes & DevOps', 'AI & Automation'],
        stack: ['Kubernetes', 'LLMs'],
        status: 'draft',
        relatedDocs: [],
        featured: false,
      },
      {
        slug: 'poc-keycloak-token-exchange',
        title: 'Keycloak Token Exchange',
        summary: 'OAuth2 token exchange and impersonation pattern.',
        phase: 'liquid',
        topics: ['IAM & Security'],
        stack: ['Keycloak', 'OAuth2', 'Docker'],
        repoUrl: 'https://github.com/masalinas/poc-keycloak-token-exchange',
        status: 'active',
        relatedDocs: ['/docs/iam-security/oauth2-token-exchange'],
        featured: true,
      },
      {
        slug: 'node-red-contrib-ccxt',
        title: 'node-red-contrib-ccxt',
        summary: 'Node-RED wrapper for the CCXT exchange library.',
        phase: 'solid',
        topics: ['IoT & Node-RED', 'Crypto & FinTech'],
        stack: ['Node-RED', 'JavaScript'],
        repoUrl: 'https://github.com/masalinas/node-red-contrib-ccxt',
        status: 'stable',
        relatedDocs: [],
        featured: true,
      },
    ],
    [
      {
        id: 'topics/iam-security/oauth2-token-exchange.mdx',
        route: '/docs/iam-security/oauth2-token-exchange',
        title: 'OAuth2 Token Exchange Patterns',
        summary: 'Delegation and impersonation architecture guide.',
        docKind: 'topic',
        topic: 'IAM & Security',
        order: 1,
        topics: ['IAM & Security'],
      },
      {
        id: 'projects/poc-keycloak-token-exchange/setup.mdx',
        route: '/docs/projects/poc-keycloak-token-exchange/setup',
        title: 'Keycloak PoC Setup',
        summary: 'Local Docker setup and realm configuration.',
        docKind: 'project',
        projectSlug: 'poc-keycloak-token-exchange',
        order: 2,
        topics: [],
      },
    ],
  );

  assert.deepEqual(projection.phaseCounts, { vapor: 1, liquid: 1, solid: 1 });
  assert.ok(projection.topics.includes('IAM & Security'));
  assert.ok(projection.topics.includes('IoT & Node-RED'));

  const kcEntry = projection.entries.find((e) => e.slug === 'poc-keycloak-token-exchange');
  assert.ok(kcEntry);
  assert.equal(kcEntry.route, '/pocs/poc-keycloak-token-exchange');
  // Both explicit relatedDocs AND implicit projectSlug doc should link
  assert.equal(kcEntry.linkedDocs.length, 2);
  assert.deepEqual(
    kcEntry.linkedDocs.map((d) => d.route),
    [
      '/docs/iam-security/oauth2-token-exchange',
      '/docs/projects/poc-keycloak-token-exchange/setup',
    ],
  );

  // Bidirectional parent lookup for project docs
  assert.equal(
    projection.parentEntryByProjectSlug['poc-keycloak-token-exchange']?.route,
    '/pocs/poc-keycloak-token-exchange',
  );

  // Graph contains phase, topic, entry, and doc nodes with edges
  const iamTopicId = `topic:${slugifyTopic('IAM & Security')}`;
  assert.ok(
    projection.graph.edges.some(
      (edge) =>
        edge.source === iamTopicId && edge.target === 'entry:liquid:poc-keycloak-token-exchange',
    ),
  );
  assert.ok(
    projection.graph.edges.some(
      (edge) =>
        edge.source === 'entry:liquid:poc-keycloak-token-exchange' &&
        edge.target === 'doc:/docs/projects/poc-keycloak-token-exchange/setup',
    ),
  );
});

test('getEntryRepositories normalizes single repoUrl, multi-repo list, and empty state', () => {
  assert.deepEqual(getEntryRepositories({}), []);

  assert.deepEqual(
    getEntryRepositories({ repoUrl: 'https://github.com/masalinas/llamad' }),
    [{ label: 'GitHub', url: 'https://github.com/masalinas/llamad' }],
  );

  const multiRepos = [
    {
      label: 'Model & Docs',
      url: 'https://github.com/masalinas/deephealth-pneumonia-model',
      role: 'CNN training & technical documentation',
    },
    {
      label: 'Backend API',
      url: 'https://github.com/masalinas/deephealth-pneumonia-api',
      role: 'IBM LoopBack REST service',
    },
    {
      label: 'Web UI',
      url: 'https://github.com/masalinas/deephealth-pneumonia-ui',
      role: 'Angular 8 diagnostic client',
    },
  ];

  assert.deepEqual(
    getEntryRepositories({
      repoUrl: 'https://github.com/masalinas/ignored-fallback',
      repositories: multiRepos,
    }),
    multiRepos,
  );
});
