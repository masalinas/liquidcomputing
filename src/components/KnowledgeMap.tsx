import { useMemo, useState } from 'react';
import { getConnectedSubgraph, type GraphNode, type KnowledgeGraphData } from '../lib/catalog-core';

interface KnowledgeMapProps {
  graph: KnowledgeGraphData;
}

export default function KnowledgeMap({ graph }: KnowledgeMapProps) {
  const phaseNodes = useMemo(
    () => graph.nodes.filter((n) => n.kind === 'phase'),
    [graph.nodes],
  );
  const topicNodes = useMemo(
    () => graph.nodes.filter((n) => n.kind === 'topic'),
    [graph.nodes],
  );
  const artifactNodes = useMemo(
    () => graph.nodes.filter((n) => n.kind === 'entry' || n.kind === 'doc'),
    [graph.nodes],
  );

  const defaultSelection = topicNodes[0]?.id ?? phaseNodes[0]?.id ?? '';
  const [selectedId, setSelectedId] = useState<string>(defaultSelection);

  const nodeMap = useMemo(
    () => new Map<string, GraphNode>(graph.nodes.map((n) => [n.id, n])),
    [graph.nodes],
  );

  const getBoxWidth = (node: GraphNode) =>
    node.kind === 'entry' || node.kind === 'doc' ? 240 : 185;

  // Compute deterministic coordinates across 3 layered columns
  const layout = useMemo(() => {
    const svgWidth = 880;
    const rowCount = Math.max(phaseNodes.length, topicNodes.length, artifactNodes.length);
    const svgHeight = Math.max(380, rowCount * 46 + 64);

    const positions = new Map<string, { x: number; y: number }>();

    const placeColumn = (nodes: GraphNode[], x: number) => {
      const topPad = 56;
      const bottomPad = 36;
      const usable = svgHeight - topPad - bottomPad;
      const step = nodes.length > 1 ? usable / (nodes.length - 1) : 0;
      nodes.forEach((node, idx) => {
        const y = nodes.length === 1 ? svgHeight / 2 : topPad + idx * step;
        positions.set(node.id, { x, y });
      });
    };

    placeColumn(phaseNodes, 118);
    placeColumn(topicNodes, 405);
    placeColumn(artifactNodes, 705);

    return { svgWidth, svgHeight, positions };
  }, [phaseNodes, topicNodes, artifactNodes]);

  // Layered subgraph highlighting across Phases -> Topics -> Entries/Docs
  const { nodeIds: connectedNodeIds, edgeKeys: highlightedEdgeKeys } = useMemo(
    () => getConnectedSubgraph(graph, selectedId),
    [graph, selectedId],
  );

  const orderedEdges = useMemo(() => {
    const background = [];
    const highlighted = [];
    for (const edge of graph.edges) {
      if (highlightedEdgeKeys.has(`${edge.source}->${edge.target}`)) {
        highlighted.push(edge);
      } else {
        background.push(edge);
      }
    }
    return [...background, ...highlighted];
  }, [graph.edges, highlightedEdgeKeys]);

  const selectedNode = nodeMap.get(selectedId);

  const connectedArtifacts = useMemo(() => {
    return artifactNodes.filter((n) => connectedNodeIds.has(n.id));
  }, [artifactNodes, connectedNodeIds]);

  const getNodeAccent = (node: GraphNode) => {
    if (node.phase === 'vapor') return 'var(--lc-vapor)';
    if (node.phase === 'liquid') return 'var(--lc-liquid)';
    if (node.phase === 'solid') return 'var(--lc-solid)';
    if (node.kind === 'doc') return 'var(--lc-liquid-2)';
    return 'var(--lc-liquid)';
  };

  const getEdgeStyle = (sourceNode: GraphNode | undefined, targetNode: GraphNode | undefined) => {
    if (sourceNode?.kind === 'phase') {
      return { stroke: getNodeAccent(sourceNode), dashed: false };
    }
    if (sourceNode?.kind === 'topic') {
      return { stroke: 'var(--lc-solid-2)', dashed: false };
    }
    if (sourceNode?.kind === 'entry' && targetNode?.kind === 'doc') {
      return { stroke: 'var(--lc-liquid-2)', dashed: true };
    }
    return { stroke: 'var(--lc-liquid)', dashed: false };
  };

  const truncate = (text: string, max: number) =>
    text.length > max ? `${text.slice(0, max - 1)}…` : text;

  return (
    <section
      id="knowledge-map"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6"
    >
      <div className="mb-6">
        <span className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--lc-solid)' }}>
          Interactive Knowledge Map
        </span>
        <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: 'var(--lc-text-strong)' }}>
          Explore Connections Across the Lab
        </h2>
        <p className="mt-1 text-sm" style={{ color: 'var(--lc-text-muted)' }}>
          Select any maturity phase, technical topic, or artifact node to highlight related ideas, PoCs, products, and documentation.
        </p>
      </div>

      {/* Quick Accessible Topic / Phase Pills */}
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Quick select Knowledge Map node">
        {topicNodes.map((node) => {
          const active = selectedId === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              aria-pressed={active}
              className="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer"
              style={
                active
                  ? {
                      borderColor: 'var(--lc-liquid)',
                      backgroundColor: 'var(--lc-liquid-soft)',
                      color: 'var(--lc-text-strong)',
                    }
                  : {
                      borderColor: 'var(--lc-border)',
                      backgroundColor: 'var(--lc-surface)',
                      color: 'var(--lc-text-muted)',
                    }
              }
            >
              {node.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* Interactive SVG Graph */}
        <div
          className="overflow-x-auto rounded-2xl border p-4"
          style={{ borderColor: 'var(--lc-border)', backgroundColor: 'var(--lc-bg-elevated)' }}
        >
          {/* Connection Legend */}
          <div
            className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-b pb-3 font-mono text-[11px]"
            style={{ borderColor: 'var(--lc-border)', color: 'var(--lc-text-muted)' }}
            aria-label="Connection color legend"
          >
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-4 rounded-full" style={{ backgroundColor: 'var(--lc-vapor)' }} />
              Vapor &rarr; Topic
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-4 rounded-full" style={{ backgroundColor: 'var(--lc-liquid)' }} />
              Liquid &rarr; Topic
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-4 rounded-full" style={{ backgroundColor: 'var(--lc-solid)' }} />
              Solid &rarr; Topic
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-4 rounded-full" style={{ backgroundColor: 'var(--lc-solid-2)' }} />
              Topic &rarr; Entry
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-0 w-4 border-t-2 border-dashed"
                style={{ borderColor: 'var(--lc-liquid-2)' }}
              />
              Entry &harr; Doc
            </span>
          </div>

          <svg
            viewBox={`0 0 ${layout.svgWidth} ${layout.svgHeight}`}
            className="h-auto w-full min-w-[640px]"
            role="img"
            aria-label="Interactive Knowledge Map connecting Phases, Technical Topics, and Lab Artifacts"
          >
            {/* Column Headers */}
            <text
              x={118}
              y={24}
              textAnchor="middle"
              fill="var(--lc-text-muted)"
              fontSize="11"
              fontFamily="ui-monospace, monospace"
            >
              PHASES
            </text>
            <text
              x={405}
              y={24}
              textAnchor="middle"
              fill="var(--lc-text-muted)"
              fontSize="11"
              fontFamily="ui-monospace, monospace"
            >
              TECHNICAL TOPICS
            </text>
            <text
              x={705}
              y={24}
              textAnchor="middle"
              fill="var(--lc-text-muted)"
              fontSize="11"
              fontFamily="ui-monospace, monospace"
            >
              IDEAS · POCS · PRODUCTS · DOCS
            </text>

            {/* Edges */}
            {orderedEdges.map((edge) => {
              const from = layout.positions.get(edge.source);
              const to = layout.positions.get(edge.target);
              const sourceNode = nodeMap.get(edge.source);
              const targetNode = nodeMap.get(edge.target);
              if (!from || !to || !sourceNode || !targetNode) return null;

              const isHighlighted = highlightedEdgeKeys.has(
                `${edge.source}->${edge.target}`,
              );
              const { stroke, dashed } = getEdgeStyle(sourceNode, targetNode);
              const sourceHalfW = getBoxWidth(sourceNode) / 2;
              const targetHalfW = getBoxWidth(targetNode) / 2;
              const isSameColumn = from.x === to.x;

              let startX: number;
              let endX: number;
              let pathD: string;

              if (isSameColumn) {
                startX = from.x + sourceHalfW;
                endX = to.x + targetHalfW;
                const arcX = Math.min(
                  layout.svgWidth - 10,
                  startX + 20 + Math.min(28, Math.abs(to.y - from.y) * 0.08),
                );
                pathD = `M ${startX} ${from.y} C ${arcX} ${from.y}, ${arcX} ${to.y}, ${endX} ${to.y}`;
              } else {
                startX = from.x + sourceHalfW;
                endX = to.x - targetHalfW;
                const midX = (startX + endX) / 2;
                pathD = `M ${startX} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${endX} ${to.y}`;
              }

              return (
                <g key={`${edge.source}->${edge.target}`}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isHighlighted ? stroke : 'var(--lc-border-strong)'}
                    strokeWidth={isHighlighted ? 2.2 : 1}
                    strokeOpacity={isHighlighted ? 0.92 : 0.2}
                    strokeDasharray={dashed ? (isHighlighted ? '5 4' : '4 3') : undefined}
                  />
                  {isHighlighted && (
                    <>
                      <circle cx={startX} cy={from.y} r={2.8} fill={stroke} />
                      <circle cx={endX} cy={to.y} r={2.8} fill={stroke} />
                    </>
                  )}
                </g>
              );
            })}

            {/* Nodes */}
            {graph.nodes.map((node) => {
              const pos = layout.positions.get(node.id);
              if (!pos) return null;
              const isSelected = node.id === selectedId;
              const isConnected = connectedNodeIds.has(node.id);
              const accent = getNodeAccent(node);
              const boxWidth = getBoxWidth(node);
              const boxHeight = 32;

              return (
                <g
                  key={node.id}
                  transform={`translate(${pos.x - boxWidth / 2}, ${pos.y - boxHeight / 2})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${node.kind}: ${node.label}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(node.id);
                    }
                  }}
                  style={{ cursor: 'pointer', outline: 'none' }}
                >
                  <rect
                    width={boxWidth}
                    height={boxHeight}
                    rx={8}
                    fill={isSelected ? 'var(--lc-surface-hover)' : 'var(--lc-surface)'}
                    stroke={isSelected || isConnected ? accent : 'var(--lc-border)'}
                    strokeWidth={isSelected ? 2 : 1}
                    strokeDasharray={node.phase === 'vapor' ? '4 3' : undefined}
                    opacity={isConnected ? 1 : 0.42}
                  />
                  <circle
                    cx={14}
                    cy={boxHeight / 2}
                    r={4}
                    fill={accent}
                    opacity={isConnected ? 1 : 0.45}
                  />
                  <text
                    x={26}
                    y={boxHeight / 2 + 4}
                    fill={isConnected ? 'var(--lc-text-strong)' : 'var(--lc-text-muted)'}
                    fontSize="11.5"
                    fontWeight={isSelected ? '700' : '500'}
                  >
                    {truncate(node.label, node.kind === 'entry' || node.kind === 'doc' ? 28 : 21)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Connected Inspector Panel */}
        <aside
          className="flex flex-col rounded-2xl border p-5"
          style={{ borderColor: 'var(--lc-border)', backgroundColor: 'var(--lc-bg-elevated)' }}
          aria-live="polite"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: 'var(--lc-liquid)' }}>
              {selectedNode?.kind ?? 'Selection'}
            </span>
            <span className="font-mono text-[11px]" style={{ color: 'var(--lc-text-muted)' }}>
              {connectedArtifacts.length} linked
            </span>
          </div>

          <h3 className="mb-1 text-lg font-bold" style={{ color: 'var(--lc-text-strong)' }}>
            {selectedNode?.label ?? 'Select a node'}
          </h3>

          {selectedNode?.summary && (
            <p className="mb-4 text-xs leading-relaxed" style={{ color: 'var(--lc-text-muted)' }}>
              {selectedNode.summary}
            </p>
          )}

          {selectedNode?.route && (
            <a
              href={selectedNode.route}
              className="mb-4 inline-flex items-center justify-center rounded-lg border px-3 py-2 text-xs font-semibold"
              style={{
                borderColor: 'var(--lc-liquid-border)',
                backgroundColor: 'var(--lc-liquid-soft)',
                color: 'var(--lc-text-strong)',
              }}
            >
              Open {selectedNode.label} &rarr;
            </a>
          )}

          <div className="border-t pt-4" style={{ borderColor: 'var(--lc-border)' }}>
            <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-wider" style={{ color: 'var(--lc-text-muted)' }}>
              Connected Entries &amp; Docs
            </h4>
            {connectedArtifacts.length === 0 ? (
              <p className="text-xs" style={{ color: 'var(--lc-text-muted)' }}>
                Select a topic or phase node to inspect its connected lab items.
              </p>
            ) : (
              <ul className="space-y-2">
                {connectedArtifacts.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.route}
                      className="block rounded-xl border p-3 transition-colors"
                      style={{
                        borderColor: 'var(--lc-border)',
                        backgroundColor: 'var(--lc-surface)',
                      }}
                    >
                      <div className="mb-1 flex items-center justify-between gap-2">
                        <span
                          className="font-mono text-[10px] uppercase"
                          style={{ color: getNodeAccent(item) }}
                        >
                          {item.kind === 'doc' ? 'Doc' : item.phase}
                        </span>
                        <span className="text-xs" style={{ color: 'var(--lc-text-muted)' }}>
                          &rarr;
                        </span>
                      </div>
                      <div className="text-xs font-semibold" style={{ color: 'var(--lc-text-strong)' }}>
                        {item.label}
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
