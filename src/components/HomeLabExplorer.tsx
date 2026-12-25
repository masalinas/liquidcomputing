import { useState } from 'react';
import FluidCanvasHero from './FluidCanvasHero';
import LabIndex from './LabIndex';
import KnowledgeMap from './KnowledgeMap';
import type {
  DocSummary,
  KnowledgeGraphData,
  LabEntry,
  LabIndexFilter,
  LabPhase,
} from '../lib/catalog-core';

interface HomeLabExplorerProps {
  entries: LabEntry[];
  docs: DocSummary[];
  parentEntryByProjectSlug: Record<string, LabEntry>;
  topics: string[];
  phaseCounts: Record<LabPhase, number>;
  graph: KnowledgeGraphData;
}

export default function HomeLabExplorer({
  entries,
  docs,
  parentEntryByProjectSlug,
  topics,
  phaseCounts,
  graph,
}: HomeLabExplorerProps) {
  const [selectedPhase, setSelectedPhase] = useState<LabIndexFilter>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');

  const handleReset = () => {
    setSelectedPhase('all');
    setSelectedTopic('all');
  };

  return (
    <>
      <FluidCanvasHero
        phaseCounts={phaseCounts}
        activePhase={selectedPhase === 'docs' ? 'all' : selectedPhase}
        onSelectPhase={(phase) => setSelectedPhase(phase)}
      />

      <LabIndex
        entries={entries}
        docs={docs}
        parentEntryByProjectSlug={parentEntryByProjectSlug}
        topics={topics}
        phaseCounts={phaseCounts}
        selectedPhase={selectedPhase}
        selectedTopic={selectedTopic}
        onPhaseChange={setSelectedPhase}
        onTopicChange={setSelectedTopic}
        onReset={handleReset}
      />

      <KnowledgeMap graph={graph} />
    </>
  );
}
