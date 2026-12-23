export type LabPhase = 'vapor' | 'liquid' | 'solid';

export interface DocSummary {
  id: string;
  route: string;
  title: string;
  summary: string;
  docKind: 'topic' | 'project';
  topic?: string;
  projectSlug?: string;
  order: number;
  topics: string[];
}

export interface CatalogRepository {
  label: string;
  url: string;
  role?: string;
}

export interface RawCatalogEntry {
  slug: string;
  title: string;
  summary: string;
  phase: LabPhase;
  topics: string[];
  stack: string[];
  repoUrl?: string;
  repositories?: CatalogRepository[];
  status: 'draft' | 'active' | 'stable' | 'archived';
  relatedDocs: string[];
  featured: boolean;
  updatedAt?: string;
}

export function getEntryRepositories(
  entry: Pick<RawCatalogEntry, 'repoUrl' | 'repositories'>,
): CatalogRepository[] {
  if (entry.repositories && entry.repositories.length > 0) {
    return entry.repositories;
  }
  if (entry.repoUrl) {
    return [{ label: 'GitHub', url: entry.repoUrl }];
  }
  return [];
}

export interface LabEntry extends RawCatalogEntry {
  route: string;
  linkedDocs: DocSummary[];
}

export interface GraphNode {
  id: string;
  label: string;
  kind: 'phase' | 'topic' | 'entry' | 'doc';
  phase?: LabPhase;
  route?: string;
  summary?: string;
  count?: number;
}

export interface GraphEdge {
  source: string;
  target: string;
}

export interface KnowledgeGraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export const PHASE_META: Record<
  LabPhase,
  { label: string; category: string; routePrefix: string; tagline: string }
> = {
  vapor: {
    label: 'Vapor',
    category: 'Ideas',
    routePrefix: '/ideas',
    tagline: 'Architecture sparks, hypotheses, and design explorations.',
  },
  liquid: {
    label: 'Liquid',
    category: 'PoCs',
    routePrefix: '/pocs',
    tagline: 'Working prototypes, experiments, and repository deep-dives.',
  },
  solid: {
    label: 'Solid',
    category: 'Products',
    routePrefix: '/products',
    tagline: 'Hardened packages, reusable tools, and structured solutions.',
  },
};

export function normalizeDocRoute(rawId: string): string {
  const cleaned = rawId
    .replace(/^\/?docs\//, '')
    .replace(/\.(md|mdx)$/i, '')
    .replace(/\/index$/i, '');

  if (cleaned.startsWith('topics/')) {
    return `/docs/${cleaned.slice('topics/'.length)}`;
  }
  return `/docs/${cleaned}`;
}

export function normalizeSlug(id: string): string {
  return id.replace(/\.(md|mdx)$/i, '');
}

export function slugifyTopic(topic: string): string {
  return topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function buildCatalogProjection(
  rawEntries: RawCatalogEntry[],
  rawDocs: DocSummary[],
): {
  entries: LabEntry[];
  docs: DocSummary[];
  topics: string[];
  phaseCounts: Record<LabPhase, number>;
  graph: KnowledgeGraphData;
  parentEntryByProjectSlug: Record<string, LabEntry>;
} {
  const docs = [...rawDocs].sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
  const docsByRoute = new Map<string, DocSummary>(docs.map((doc) => [doc.route, doc]));

  const phaseOrder: Record<LabPhase, number> = { solid: 0, liquid: 1, vapor: 2 };

  const entries: LabEntry[] = rawEntries
    .map((entry) => {
      const route = `${PHASE_META[entry.phase].routePrefix}/${entry.slug}`;
      const matched = new Map<string, DocSummary>();

      // Explicit relatedDocs links
      for (const rel of entry.relatedDocs) {
        const normalized = rel.startsWith('/docs/') ? rel : normalizeDocRoute(rel);
        const found = docsByRoute.get(normalized);
        if (found) matched.set(found.route, found);
      }

      // Implicit project docs matching projectSlug === entry.slug
      for (const doc of docs) {
        if (doc.docKind === 'project' && doc.projectSlug === entry.slug) {
          matched.set(doc.route, doc);
        }
      }

      return {
        ...entry,
        route,
        linkedDocs: Array.from(matched.values()).sort(
          (a, b) => a.order - b.order || a.title.localeCompare(b.title),
        ),
      };
    })
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      if (phaseOrder[a.phase] !== phaseOrder[b.phase]) {
        return phaseOrder[a.phase] - phaseOrder[b.phase];
      }
      return a.title.localeCompare(b.title);
    });

  const parentEntryByProjectSlug: Record<string, LabEntry> = {};
  for (const entry of entries) {
    if (entry.phase === 'liquid' || entry.phase === 'solid') {
      parentEntryByProjectSlug[entry.slug] = entry;
    }
  }

  const phaseCounts: Record<LabPhase, number> = { vapor: 0, liquid: 0, solid: 0 };
  const topicSet = new Set<string>();

  for (const entry of entries) {
    phaseCounts[entry.phase] += 1;
    for (const topic of entry.topics) {
      topicSet.add(topic);
    }
  }
  for (const doc of docs) {
    if (doc.topic) topicSet.add(doc.topic);
    for (const topic of doc.topics) topicSet.add(topic);
  }

  const topics = Array.from(topicSet).sort((a, b) => a.localeCompare(b));

  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];
  const edgeKeys = new Set<string>();

  const addEdge = (source: string, target: string) => {
    const key = `${source}->${target}`;
    if (edgeKeys.has(key)) return;
    edgeKeys.add(key);
    edges.push({ source, target });
  };

  // Phase nodes
  for (const phase of ['vapor', 'liquid', 'solid'] as LabPhase[]) {
    nodes.push({
      id: `phase:${phase}`,
      label: `${PHASE_META[phase].label} (${PHASE_META[phase].category})`,
      kind: 'phase',
      phase,
      route: PHASE_META[phase].routePrefix,
      summary: PHASE_META[phase].tagline,
      count: phaseCounts[phase],
    });
  }

  // Topic nodes
  const topicCounts = new Map<string, number>();
  for (const topic of topics) {
    topicCounts.set(topic, 0);
  }
  for (const entry of entries) {
    for (const topic of entry.topics) {
      topicCounts.set(topic, (topicCounts.get(topic) ?? 0) + 1);
    }
  }
  for (const doc of docs) {
    const docTopics = new Set<string>([...doc.topics, ...(doc.topic ? [doc.topic] : [])]);
    for (const topic of docTopics) {
      topicCounts.set(topic, (topicCounts.get(topic) ?? 0) + 1);
    }
  }

  for (const topic of topics) {
    nodes.push({
      id: `topic:${slugifyTopic(topic)}`,
      label: topic,
      kind: 'topic',
      count: topicCounts.get(topic) ?? 0,
    });
  }

  // Entry nodes + edges
  for (const entry of entries) {
    const entryNodeId = `entry:${entry.phase}:${entry.slug}`;
    nodes.push({
      id: entryNodeId,
      label: entry.title,
      kind: 'entry',
      phase: entry.phase,
      route: entry.route,
      summary: entry.summary,
    });

    addEdge(`phase:${entry.phase}`, entryNodeId);
    for (const topic of entry.topics) {
      const topicNodeId = `topic:${slugifyTopic(topic)}`;
      addEdge(`phase:${entry.phase}`, topicNodeId);
      addEdge(topicNodeId, entryNodeId);
    }
    for (const doc of entry.linkedDocs) {
      addEdge(entryNodeId, `doc:${doc.route}`);
    }
  }

  // Doc nodes + edges
  for (const doc of docs) {
    const docNodeId = `doc:${doc.route}`;
    nodes.push({
      id: docNodeId,
      label: doc.title,
      kind: 'doc',
      route: doc.route,
      summary: doc.summary,
    });

    const docTopics = new Set<string>([...doc.topics, ...(doc.topic ? [doc.topic] : [])]);
    if (doc.docKind === 'project' && doc.projectSlug) {
      const parent = parentEntryByProjectSlug[doc.projectSlug];
      if (parent) {
        for (const t of parent.topics) docTopics.add(t);
        addEdge(`phase:${parent.phase}`, docNodeId);
      }
    }
    for (const topic of docTopics) {
      addEdge(`topic:${slugifyTopic(topic)}`, docNodeId);
    }
  }

  return {
    entries,
    docs,
    topics,
    phaseCounts,
    graph: { nodes, edges },
    parentEntryByProjectSlug,
  };
}
