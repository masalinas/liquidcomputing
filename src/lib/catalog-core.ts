export type LabPhase = 'vapor' | 'liquid' | 'solid';
export type LabIndexFilter = LabPhase | 'docs' | 'all';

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
  repoUrl?: string;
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
  websiteUrl?: string;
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
  const linkedDocRoutes = new Set<string>();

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

    if (entry.topics.length > 0) {
      for (const topic of entry.topics) {
        const topicNodeId = `topic:${slugifyTopic(topic)}`;
        addEdge(`phase:${entry.phase}`, topicNodeId);
        addEdge(topicNodeId, entryNodeId);
      }
    } else {
      addEdge(`phase:${entry.phase}`, entryNodeId);
    }
    for (const doc of entry.linkedDocs) {
      linkedDocRoutes.add(doc.route);
      addEdge(entryNodeId, `doc:${doc.route}`);
    }
  }

  // Doc nodes + edges
  // Docs attached to an entry (project docs or entry-linked docs) are reached via
  // Phase -> Topic -> Entry -> Doc to avoid redundant Topic -> Doc shortcuts.
  // Standalone docs (not linked to any entry) still connect directly to their topics.
  for (const doc of docs) {
    const docNodeId = `doc:${doc.route}`;
    nodes.push({
      id: docNodeId,
      label: doc.title,
      kind: 'doc',
      route: doc.route,
      summary: doc.summary,
    });

    const isAttachedToEntry = linkedDocRoutes.has(doc.route);
    if (isAttachedToEntry) {
      continue;
    }

    const docTopics = new Set<string>([...doc.topics, ...(doc.topic ? [doc.topic] : [])]);
    const parent =
      doc.docKind === 'project' && doc.projectSlug
        ? parentEntryByProjectSlug[doc.projectSlug]
        : undefined;
    if (parent) {
      for (const t of parent.topics) docTopics.add(t);
    }
    if (docTopics.size > 0) {
      for (const topic of docTopics) {
        const topicNodeId = `topic:${slugifyTopic(topic)}`;
        if (parent) {
          addEdge(`phase:${parent.phase}`, topicNodeId);
        }
        addEdge(topicNodeId, docNodeId);
      }
    } else if (parent) {
      addEdge(`phase:${parent.phase}`, docNodeId);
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

export function getConnectedSubgraph(
  graph: KnowledgeGraphData,
  selectedId: string,
): { nodeIds: Set<string>; edgeKeys: Set<string> } {
  const nodeIds = new Set<string>();
  const edgeKeys = new Set<string>();

  if (!selectedId) {
    return { nodeIds, edgeKeys };
  }

  const nodeMap = new Map<string, GraphNode>(graph.nodes.map((n) => [n.id, n]));
  const selected = nodeMap.get(selectedId);
  if (!selected) {
    return { nodeIds, edgeKeys };
  }

  const allEdgeKeys = new Set<string>(graph.edges.map((e) => `${e.source}->${e.target}`));
  const addHighlightedEdge = (source: string, target: string) => {
    const key = `${source}->${target}`;
    if (allEdgeKeys.has(key)) {
      edgeKeys.add(key);
      return true;
    }
    return false;
  };

  nodeIds.add(selectedId);

  if (selected.kind === 'phase') {
    const connectedEntries = new Set<string>();
    for (const node of graph.nodes) {
      if (node.kind === 'entry' && node.phase === selected.phase) {
        connectedEntries.add(node.id);
        nodeIds.add(node.id);
      }
    }

    // Include docs linked to entries in this phase
    const connectedDocs = new Set<string>();
    for (const edge of graph.edges) {
      if (connectedEntries.has(edge.source)) {
        const targetNode = nodeMap.get(edge.target);
        if (targetNode?.kind === 'doc') {
          connectedDocs.add(targetNode.id);
          nodeIds.add(targetNode.id);
          edgeKeys.add(`${edge.source}->${edge.target}`);
        }
      }
    }

    // Include topics connected to this phase and highlight phase -> topic -> artifact paths
    const connectedTopics = new Set<string>();
    for (const edge of graph.edges) {
      if (edge.source === selectedId) {
        const targetNode = nodeMap.get(edge.target);
        if (targetNode?.kind === 'topic') {
          connectedTopics.add(targetNode.id);
          nodeIds.add(targetNode.id);
          edgeKeys.add(`${edge.source}->${edge.target}`);
        } else if (targetNode?.kind === 'entry' || targetNode?.kind === 'doc') {
          nodeIds.add(targetNode.id);
          edgeKeys.add(`${edge.source}->${edge.target}`);
        }
      }
    }

    for (const edge of graph.edges) {
      if (
        connectedTopics.has(edge.source) &&
        (connectedEntries.has(edge.target) || connectedDocs.has(edge.target))
      ) {
        edgeKeys.add(`${edge.source}->${edge.target}`);
      }
    }
  } else if (selected.kind === 'topic') {
    const connectedEntries = new Set<string>();
    for (const edge of graph.edges) {
      if (edge.target === selectedId) {
        nodeIds.add(edge.source);
        edgeKeys.add(`${edge.source}->${edge.target}`);
      } else if (edge.source === selectedId) {
        nodeIds.add(edge.target);
        edgeKeys.add(`${edge.source}->${edge.target}`);
        if (nodeMap.get(edge.target)?.kind === 'entry') {
          connectedEntries.add(edge.target);
        }
      }
    }

    // Include docs attached to entries connected to this topic via Entry -> Doc
    for (const edge of graph.edges) {
      const targetNode = nodeMap.get(edge.target);
      if (connectedEntries.has(edge.source) && targetNode?.kind === 'doc') {
        nodeIds.add(edge.target);
        edgeKeys.add(`${edge.source}->${edge.target}`);
      }
    }
  } else if (selected.kind === 'entry') {
    const phaseId = selected.phase ? `phase:${selected.phase}` : undefined;
    if (phaseId && nodeMap.has(phaseId)) {
      nodeIds.add(phaseId);
    }

    const connectedTopics: string[] = [];
    for (const edge of graph.edges) {
      if (edge.target === selectedId) {
        const sourceNode = nodeMap.get(edge.source);
        if (sourceNode?.kind === 'topic') {
          connectedTopics.push(edge.source);
          nodeIds.add(edge.source);
          edgeKeys.add(`${edge.source}->${edge.target}`);
        } else if (sourceNode?.kind === 'phase') {
          nodeIds.add(edge.source);
          edgeKeys.add(`${edge.source}->${edge.target}`);
        }
      } else if (edge.source === selectedId) {
        const targetNode = nodeMap.get(edge.target);
        if (targetNode?.kind === 'doc') {
          nodeIds.add(edge.target);
          edgeKeys.add(`${edge.source}->${edge.target}`);
        }
      }
    }

    if (phaseId) {
      for (const topicId of connectedTopics) {
        addHighlightedEdge(phaseId, topicId);
      }
    }
  } else if (selected.kind === 'doc') {
    const directTopics: string[] = [];
    const linkedEntries: GraphNode[] = [];
    const connectedPhaseIds = new Set<string>();

    for (const edge of graph.edges) {
      if (edge.target === selectedId) {
        const sourceNode = nodeMap.get(edge.source);
        if (sourceNode?.kind === 'topic') {
          directTopics.push(edge.source);
          nodeIds.add(edge.source);
          edgeKeys.add(`${edge.source}->${edge.target}`);
        } else if (sourceNode?.kind === 'entry') {
          linkedEntries.push(sourceNode);
          nodeIds.add(edge.source);
          edgeKeys.add(`${edge.source}->${edge.target}`);
        } else if (sourceNode?.kind === 'phase') {
          connectedPhaseIds.add(edge.source);
          nodeIds.add(edge.source);
          edgeKeys.add(`${edge.source}->${edge.target}`);
        }
      }
    }

    // Trace backwards from linked entries: Phase -> Topic -> Entry -> Doc
    for (const entry of linkedEntries) {
      const phaseId = entry.phase ? `phase:${entry.phase}` : undefined;
      if (phaseId && nodeMap.has(phaseId)) {
        connectedPhaseIds.add(phaseId);
        nodeIds.add(phaseId);
      }
      for (const edge of graph.edges) {
        if (edge.target === entry.id) {
          const sourceNode = nodeMap.get(edge.source);
          if (sourceNode?.kind === 'topic') {
            nodeIds.add(edge.source);
            edgeKeys.add(`${edge.source}->${edge.target}`);
            if (phaseId) {
              addHighlightedEdge(phaseId, edge.source);
            }
          } else if (sourceNode?.kind === 'phase') {
            connectedPhaseIds.add(edge.source);
            nodeIds.add(edge.source);
            edgeKeys.add(`${edge.source}->${edge.target}`);
          }
        }
      }
    }

    // For standalone docs connected directly to topics, highlight incoming Phase -> Topic edges
    for (const topicId of directTopics) {
      let hasIncomingPhase = false;
      for (const phaseId of connectedPhaseIds) {
        if (addHighlightedEdge(phaseId, topicId)) {
          hasIncomingPhase = true;
        }
      }
      if (!hasIncomingPhase) {
        for (const edge of graph.edges) {
          if (edge.target === topicId && nodeMap.get(edge.source)?.kind === 'phase') {
            nodeIds.add(edge.source);
            edgeKeys.add(`${edge.source}->${edge.target}`);
          }
        }
      }
    }
  }

  return { nodeIds, edgeKeys };
}

export type LabIndexItem =
  | { kind: 'entry'; entry: LabEntry }
  | { kind: 'doc'; doc: DocSummary; topics: string[]; parentEntry?: LabEntry };

export function resolveDocTopics(
  doc: DocSummary,
  parentEntryByProjectSlug: Record<string, LabEntry>,
): string[] {
  const topicSet = new Set<string>([...doc.topics, ...(doc.topic ? [doc.topic] : [])]);
  if (doc.docKind === 'project' && doc.projectSlug) {
    const parent = parentEntryByProjectSlug[doc.projectSlug];
    if (parent) {
      for (const topic of parent.topics) {
        topicSet.add(topic);
      }
    }
  }
  return Array.from(topicSet);
}

export function filterLabIndexItems(
  entries: LabEntry[],
  docs: DocSummary[],
  parentEntryByProjectSlug: Record<string, LabEntry>,
  filter: LabIndexFilter,
  selectedTopic: string,
): LabIndexItem[] {
  const items: LabIndexItem[] = [];

  if (filter !== 'docs') {
    for (const entry of entries) {
      const matchesPhase = filter === 'all' || entry.phase === filter;
      const matchesTopic = selectedTopic === 'all' || entry.topics.includes(selectedTopic);
      if (matchesPhase && matchesTopic) {
        items.push({ kind: 'entry', entry });
      }
    }
  }

  if (filter === 'all' || filter === 'docs') {
    for (const doc of docs) {
      const docTopics = resolveDocTopics(doc, parentEntryByProjectSlug);
      const matchesTopic = selectedTopic === 'all' || docTopics.includes(selectedTopic);
      if (matchesTopic) {
        const parentEntry =
          doc.docKind === 'project' && doc.projectSlug
            ? parentEntryByProjectSlug[doc.projectSlug]
            : undefined;
        items.push({ kind: 'doc', doc, topics: docTopics, parentEntry });
      }
    }
  }

  return items;
}

export interface PaginatedResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
}

export function paginateItems<T>(
  items: T[],
  page: number,
  pageSize = 5,
): PaginatedResult<T> {
  const safePageSize = Math.max(1, Math.floor(pageSize));
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize));
  const safePage = Math.min(totalPages, Math.max(1, Math.floor(page || 1)));

  if (totalItems === 0) {
    return {
      items: [],
      page: 1,
      pageSize: safePageSize,
      totalItems: 0,
      totalPages: 1,
      startIndex: 0,
      endIndex: 0,
    };
  }

  const offset = (safePage - 1) * safePageSize;
  const sliced = items.slice(offset, offset + safePageSize);
  return {
    items: sliced,
    page: safePage,
    pageSize: safePageSize,
    totalItems,
    totalPages,
    startIndex: offset + 1,
    endIndex: offset + sliced.length,
  };
}
