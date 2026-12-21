import { useState } from 'react';
import FluidCanvasHero from './FluidCanvasHero';
import LabIndex from './LabIndex';
import KnowledgeMap from './KnowledgeMap';
import type { KnowledgeGraphData, LabEntry, LabPhase } from '../lib/catalog-core';

interface HomeLabExplorerProps {
  entries: LabEntry[];
  topics: string[];
  phaseCounts: Record<LabPhase, number>;
  graph: KnowledgeGraphData;
}

export default function HomeLabExplorer({
  entries,
  topics,
  phaseCounts,
  graph,
}: HomeLabExplorerProps) {
  const [selectedPhase, setSelectedPhase] = useState<LabPhase | 'all'>('all');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');

  const handleReset = () => {
    setSelectedPhase('all');
    setSelectedTopic('all');
  };

  return (
    <>
      <FluidCanvasHero
        phaseCounts={phaseCounts}
        activePhase={selectedPhase}
        onSelectPhase={(phase) => setSelectedPhase(phase)}
      />

      <LabIndex
        entries={entries}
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
