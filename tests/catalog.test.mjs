import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCatalogProjection,
  filterLabIndexItems,
  getConnectedSubgraph,
  getEntryRepositories,
  normalizeDocRoute,
  paginateItems,
  resolveDocTopics,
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

  // No direct phase -> entry or phase -> doc bypass edges when topics exist
  assert.ok(
    !projection.graph.edges.some(
      (edge) =>
        edge.source.startsWith('phase:') &&
        (edge.target.startsWith('entry:') || edge.target.startsWith('doc:')),
    ),
  );
});

test('getConnectedSubgraph connects middle-column topics cleanly for every node kind', () => {
  const projection = buildCatalogProjection(
    [
      {
        slug: 'llamad',
        title: 'Llamad',
        summary: 'Distributed GPU cluster control plane.',
        phase: 'solid',
        topics: ['AI & Deep Learning'],
        stack: ['llama.cpp'],
        status: 'stable',
        relatedDocs: ['/docs/projects/llamad/deployment'],
        featured: true,
      },
      {
        slug: 'node-red-contrib-ccxt',
        title: 'node-red-contrib-ccxt',
        summary: 'Node-RED wrapper for CCXT.',
        phase: 'solid',
        topics: ['IoT & Node-RED', 'Crypto & FinTech'],
        stack: ['Node-RED'],
        status: 'stable',
        relatedDocs: ['/docs/projects/node-red-contrib-ccxt/quickstart'],
        featured: true,
      },
      {
        slug: 'poc-keycloak-token-exchange',
        title: 'Keycloak Token Exchange',
        summary: 'OAuth2 token exchange PoC.',
        phase: 'liquid',
        topics: ['IAM & Security'],
        stack: ['Keycloak'],
        status: 'active',
        relatedDocs: ['/docs/iam-security/oauth2-token-exchange'],
        featured: true,
      },
    ],
    [
      {
        id: 'projects/llamad/deployment.mdx',
        route: '/docs/projects/llamad/deployment',
        title: 'Llamad Deployment Guide',
        summary: 'Deploy Llamad.',
        docKind: 'project',
        projectSlug: 'llamad',
        order: 1,
        topics: ['AI & Deep Learning'],
      },
      {
        id: 'projects/node-red-contrib-ccxt/quickstart.mdx',
        route: '/docs/projects/node-red-contrib-ccxt/quickstart',
        title: 'node-red-contrib-ccxt Quickstart',
        summary: 'Quickstart guide.',
        docKind: 'project',
        projectSlug: 'node-red-contrib-ccxt',
        order: 2,
        topics: ['IoT & Node-RED', 'Crypto & FinTech'],
      },
      {
        id: 'topics/iam-security/oauth2-token-exchange.mdx',
        route: '/docs/iam-security/oauth2-token-exchange',
        title: 'OAuth2 Token Exchange',
        summary: 'Topic guide.',
        docKind: 'topic',
        topic: 'IAM & Security',
        order: 3,
        topics: ['IAM & Security'],
      },
    ],
  );

  const { graph } = projection;
  const aiTopic = `topic:${slugifyTopic('AI & Deep Learning')}`;
  const iotTopic = `topic:${slugifyTopic('IoT & Node-RED')}`;
  const cryptoTopic = `topic:${slugifyTopic('Crypto & FinTech')}`;
  const iamTopic = `topic:${slugifyTopic('IAM & Security')}`;

  // 1. Selecting an entry highlights phase -> topic AND topic -> entry AND entry -> doc
  const ccxtSubgraph = getConnectedSubgraph(graph, 'entry:solid:node-red-contrib-ccxt');
  assert.ok(ccxtSubgraph.nodeIds.has('phase:solid'));
  assert.ok(ccxtSubgraph.nodeIds.has(iotTopic));
  assert.ok(ccxtSubgraph.nodeIds.has(cryptoTopic));
  assert.ok(ccxtSubgraph.nodeIds.has('doc:/docs/projects/node-red-contrib-ccxt/quickstart'));
  assert.ok(ccxtSubgraph.edgeKeys.has(`phase:solid->${iotTopic}`));
  assert.ok(ccxtSubgraph.edgeKeys.has(`phase:solid->${cryptoTopic}`));
  assert.ok(ccxtSubgraph.edgeKeys.has(`${iotTopic}->entry:solid:node-red-contrib-ccxt`));
  assert.ok(ccxtSubgraph.edgeKeys.has(`${cryptoTopic}->entry:solid:node-red-contrib-ccxt`));
  assert.ok(
    ccxtSubgraph.edgeKeys.has(
      'entry:solid:node-red-contrib-ccxt->doc:/docs/projects/node-red-contrib-ccxt/quickstart',
    ),
  );

  // 2. Selecting Llamad highlights phase:solid -> AI & Deep Learning -> Llamad -> doc
  const llamadSubgraph = getConnectedSubgraph(graph, 'entry:solid:llamad');
  assert.ok(llamadSubgraph.edgeKeys.has(`phase:solid->${aiTopic}`));
  assert.ok(llamadSubgraph.edgeKeys.has(`${aiTopic}->entry:solid:llamad`));
  assert.ok(llamadSubgraph.edgeKeys.has('entry:solid:llamad->doc:/docs/projects/llamad/deployment'));

  // 3. Selecting a phase highlights phase -> topic -> entry/doc for every connected topic
  const solidSubgraph = getConnectedSubgraph(graph, 'phase:solid');
  assert.ok(solidSubgraph.edgeKeys.has(`phase:solid->${aiTopic}`));
  assert.ok(solidSubgraph.edgeKeys.has(`${aiTopic}->entry:solid:llamad`));
  assert.ok(solidSubgraph.edgeKeys.has(`phase:solid->${cryptoTopic}`));
  assert.ok(solidSubgraph.edgeKeys.has(`${cryptoTopic}->entry:solid:node-red-contrib-ccxt`));
  assert.ok(!solidSubgraph.nodeIds.has('entry:liquid:poc-keycloak-token-exchange'));

  // 4. Selecting an attached doc traces Phase -> Topic -> Entry -> Doc (no redundant Topic -> Doc)
  assert.ok(
    !graph.edges.some(
      (edge) =>
        edge.source === cryptoTopic &&
        edge.target === 'doc:/docs/projects/node-red-contrib-ccxt/quickstart',
    ),
  );
  assert.ok(
    !graph.edges.some(
      (edge) =>
        edge.source === iamTopic &&
        edge.target === 'doc:/docs/iam-security/oauth2-token-exchange',
    ),
  );

  // Selecting a topic still surfaces attached docs via Entry -> Doc
  const cryptoSubgraph = getConnectedSubgraph(graph, cryptoTopic);
  assert.ok(cryptoSubgraph.nodeIds.has('entry:solid:node-red-contrib-ccxt'));
  assert.ok(cryptoSubgraph.nodeIds.has('doc:/docs/projects/node-red-contrib-ccxt/quickstart'));
  assert.ok(
    cryptoSubgraph.edgeKeys.has(
      'entry:solid:node-red-contrib-ccxt->doc:/docs/projects/node-red-contrib-ccxt/quickstart',
    ),
  );

  // Selecting a doc traces backwards cleanly through its linked entry and topics
  const docSubgraph = getConnectedSubgraph(graph, 'doc:/docs/iam-security/oauth2-token-exchange');
  assert.ok(docSubgraph.nodeIds.has('phase:liquid'));
  assert.ok(docSubgraph.nodeIds.has(iamTopic));
  assert.ok(docSubgraph.nodeIds.has('entry:liquid:poc-keycloak-token-exchange'));
  assert.ok(docSubgraph.edgeKeys.has(`phase:liquid->${iamTopic}`));
  assert.ok(docSubgraph.edgeKeys.has(`${iamTopic}->entry:liquid:poc-keycloak-token-exchange`));
  assert.ok(
    docSubgraph.edgeKeys.has(
      'entry:liquid:poc-keycloak-token-exchange->doc:/docs/iam-security/oauth2-token-exchange',
    ),
  );

  // 5. Invariant: for EVERY node in the graph, every highlighted topic has BOTH an incoming
  // highlighted edge from a phase AND an outgoing highlighted edge to an entry/doc
  for (const node of graph.nodes) {
    const sub = getConnectedSubgraph(graph, node.id);
    for (const id of sub.nodeIds) {
      if (!id.startsWith('topic:')) continue;
      const hasIncoming = Array.from(sub.edgeKeys).some((k) => k.endsWith(`->${id}`));
      const hasOutgoing = Array.from(sub.edgeKeys).some((k) => k.startsWith(`${id}->`));
      assert.ok(hasIncoming, `Topic ${id} missing incoming highlighted edge when ${node.id} selected`);
      assert.ok(hasOutgoing, `Topic ${id} missing outgoing highlighted edge when ${node.id} selected`);
    }
  }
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

test('standalone topic docs preserve repoUrl and connect directly to their topic in the Knowledge Map', () => {
  const projection = buildCatalogProjection(
    [
      {
        slug: 'coin-machine',
        title: 'Coin Machine',
        summary: 'Architecture experiment.',
        phase: 'liquid',
        topics: ['Architecture'],
        stack: ['Java'],
        status: 'active',
        relatedDocs: [],
        featured: false,
      },
    ],
    [
      {
        id: 'topics/architecture/spring-boot-microservices-guide.mdx',
        route: '/docs/architecture/spring-boot-microservices-guide',
        title: 'Spring Boot 3.5 Microservices Architecture Guide',
        summary: 'Bilingual Docs-as-Code reference guide.',
        docKind: 'topic',
        topic: 'Architecture',
        order: 1,
        topics: ['Architecture'],
        repoUrl: 'https://github.com/masalinas/doc-spring-software-architect',
      },
    ],
  );

  const guide = projection.docs.find(
    (d) => d.route === '/docs/architecture/spring-boot-microservices-guide',
  );
  assert.ok(guide);
  assert.equal(guide.repoUrl, 'https://github.com/masalinas/doc-spring-software-architect');

  const archTopic = `topic:${slugifyTopic('Architecture')}`;
  const docId = 'doc:/docs/architecture/spring-boot-microservices-guide';
  assert.ok(
    projection.graph.edges.some((edge) => edge.source === archTopic && edge.target === docId),
  );

  const sub = getConnectedSubgraph(projection.graph, docId);
  assert.ok(sub.nodeIds.has(archTopic));
  assert.ok(sub.nodeIds.has('phase:liquid'));
  assert.ok(sub.edgeKeys.has(`phase:liquid->${archTopic}`));
  assert.ok(sub.edgeKeys.has(`${archTopic}->${docId}`));
});

test('filterLabIndexItems supports all, phase, docs, and topic filters with consistent totals', () => {
  const projection = buildCatalogProjection(
    [
      {
        slug: 'agentic-ops',
        title: 'Agentic Ops',
        summary: 'Vapor idea.',
        phase: 'vapor',
        topics: ['Architecture'],
        stack: ['Kubernetes'],
        status: 'draft',
        relatedDocs: [],
        featured: false,
      },
      {
        slug: 'poc-keycloak',
        title: 'Keycloak PoC',
        summary: 'Liquid PoC.',
        phase: 'liquid',
        topics: ['IAM & Security', 'Architecture'],
        stack: ['Keycloak'],
        status: 'active',
        relatedDocs: [],
        featured: true,
      },
      {
        slug: 'llamad',
        title: 'Llamad',
        summary: 'Solid product.',
        phase: 'solid',
        topics: ['AI & Deep Learning'],
        stack: ['Python'],
        status: 'stable',
        relatedDocs: [],
        featured: true,
      },
    ],
    [
      {
        id: 'topics/architecture/spring-boot-microservices-guide.mdx',
        route: '/docs/architecture/spring-boot-microservices-guide',
        title: 'Spring Boot 3.5 Microservices Architecture Guide',
        summary: 'Standalone topic guide.',
        docKind: 'topic',
        topic: 'Architecture',
        order: 1,
        topics: ['Architecture'],
        repoUrl: 'https://github.com/masalinas/doc-spring-software-architect',
      },
      {
        id: 'projects/poc-keycloak/setup.mdx',
        route: '/docs/projects/poc-keycloak/setup',
        title: 'Keycloak Setup',
        summary: 'Project setup doc.',
        docKind: 'project',
        projectSlug: 'poc-keycloak',
        order: 2,
        topics: [],
      },
    ],
  );

  const { entries, docs, parentEntryByProjectSlug } = projection;

  // Inherited parent entry topics are resolved for project docs
  const projectDoc = docs.find((d) => d.route === '/docs/projects/poc-keycloak/setup');
  assert.ok(projectDoc);
  assert.deepEqual(
    resolveDocTopics(projectDoc, parentEntryByProjectSlug).sort(),
    ['Architecture', 'IAM & Security'],
  );

  // Totals add up: All = Vapor + Liquid + Solid + Docs
  const allItems = filterLabIndexItems(entries, docs, parentEntryByProjectSlug, 'all', 'all');
  const vaporItems = filterLabIndexItems(entries, docs, parentEntryByProjectSlug, 'vapor', 'all');
  const liquidItems = filterLabIndexItems(entries, docs, parentEntryByProjectSlug, 'liquid', 'all');
  const solidItems = filterLabIndexItems(entries, docs, parentEntryByProjectSlug, 'solid', 'all');
  const docItems = filterLabIndexItems(entries, docs, parentEntryByProjectSlug, 'docs', 'all');

  assert.equal(allItems.length, entries.length + docs.length);
  assert.equal(
    allItems.length,
    vaporItems.length + liquidItems.length + solidItems.length + docItems.length,
  );
  assert.equal(docItems.length, 2);
  assert.ok(docItems.every((item) => item.kind === 'doc'));

  // Combined Docs + Topic filter
  const archDocs = filterLabIndexItems(
    entries,
    docs,
    parentEntryByProjectSlug,
    'docs',
    'Architecture',
  );
  assert.equal(archDocs.length, 2);

  const iamDocs = filterLabIndexItems(
    entries,
    docs,
    parentEntryByProjectSlug,
    'docs',
    'IAM & Security',
  );
  assert.equal(iamDocs.length, 1);
  assert.equal(iamDocs[0].kind, 'doc');
  assert.equal(iamDocs[0].doc.route, '/docs/projects/poc-keycloak/setup');

  // Empty combination
  const aiDocs = filterLabIndexItems(
    entries,
    docs,
    parentEntryByProjectSlug,
    'docs',
    'AI & Deep Learning',
  );
  assert.equal(aiDocs.length, 0);
});

test('multi-repo product preserves websiteUrl and repositories metadata', () => {
  const projection = buildCatalogProjection(
    [
      {
        slug: 'veradoc',
        title: 'Veradoc',
        summary: 'Self-hosted private RAG platform.',
        phase: 'solid',
        topics: ['AI & RAG', 'Architecture'],
        stack: ['FastAPI', 'Angular 20', 'MinIO', 'LanceDB', 'Ollama'],
        websiteUrl: 'https://veradoc.ai',
        repositories: [
          { label: 'Backend', url: 'https://github.com/Veradoc/veradoc-back' },
          { label: 'Portal UI', url: 'https://github.com/Veradoc/veradoc-ui' },
          { label: 'Web & Installer', url: 'https://github.com/Veradoc/veradoc-web' },
          { label: 'Telemetry', url: 'https://github.com/Veradoc/veradoc-telemetry' },
        ],
        status: 'stable',
        relatedDocs: [],
        featured: true,
      },
    ],
    [],
  );

  const veradoc = projection.entries.find((e) => e.slug === 'veradoc');
  assert.ok(veradoc);
  assert.equal(veradoc.websiteUrl, 'https://veradoc.ai');
  assert.equal(getEntryRepositories(veradoc).length, 4);
});

test('paginateItems slices pages, handles partial last page, empty lists, and clamps out-of-range pages', () => {
  const data = Array.from({ length: 12 }, (_, idx) => `item-${idx + 1}`);

  const page1 = paginateItems(data, 1, 5);
  assert.deepEqual(page1.items, ['item-1', 'item-2', 'item-3', 'item-4', 'item-5']);
  assert.equal(page1.page, 1);
  assert.equal(page1.totalPages, 3);
  assert.equal(page1.startIndex, 1);
  assert.equal(page1.endIndex, 5);

  const page3 = paginateItems(data, 3, 5);
  assert.deepEqual(page3.items, ['item-11', 'item-12']);
  assert.equal(page3.page, 3);
  assert.equal(page3.startIndex, 11);
  assert.equal(page3.endIndex, 12);

  // Out-of-range clamping
  const clampedHigh = paginateItems(data, 99, 5);
  assert.equal(clampedHigh.page, 3);
  assert.deepEqual(clampedHigh.items, ['item-11', 'item-12']);

  const clampedLow = paginateItems(data, 0, 5);
  assert.equal(clampedLow.page, 1);
  assert.deepEqual(clampedLow.items, ['item-1', 'item-2', 'item-3', 'item-4', 'item-5']);

  // Empty list
  const empty = paginateItems([], 2, 5);
  assert.deepEqual(empty.items, []);
  assert.equal(empty.page, 1);
  assert.equal(empty.totalPages, 1);
  assert.equal(empty.totalItems, 0);
  assert.equal(empty.startIndex, 0);
  assert.equal(empty.endIndex, 0);
});
