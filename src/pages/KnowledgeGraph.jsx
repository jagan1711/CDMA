import React, { useEffect, useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Skeleton } from '../components/ui/Skeleton';

const mockNodes = [
  { id: 1, label: 'Project: CDMA', type: 'project' },
  { id: 2, label: 'Concept: Context windows', type: 'concept' },
  { id: 3, label: 'Doc: Architecture RFC', type: 'document' },
  { id: 4, label: 'Person: Jagan', type: 'person' },
];

const mockRelations = [
  'CDMA ↔ Context windows',
  'CDMA ↔ Architecture RFC',
  'Jagan ↔ CDMA',
];

const chipClasses =
  'px-3 py-1 rounded text-xs bg-surface2 text-muted border border-border hover:border-accent/50 transition-colors cursor-pointer';

const KnowledgeGraph = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className="relative min-h-screen">
      <div className="ai-bg-glow" />
      <div className="relative z-10 flex-1 flex flex-col pb-10">
        <div className="w-full max-w-[760px] mx-auto pt-10 px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl font-semibold tracking-tight">
                Knowledge graph
              </h1>
              <p className="mt-2 text-gray-300 text-sm">
                Explore how your memories, documents, and concepts connect inside CDMA.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="subtle" size="sm">
                Reset view
              </Button>
              <Button variant="solid" size="sm">
                New pin
              </Button>
            </div>
          </div>

          {loading ? (
            <div className="space-y-6">
              <Skeleton className="h-4 w-56" />
              <Skeleton className="h-10 w-full" />
              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.1fr)] gap-6">
                <Skeleton className="h-[280px] w-full" />
                <div className="space-y-4">
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-20 w-full" />
                </div>
              </div>
            </div>
          ) : (
          <>
          {/* Filters / mode bar */}
          <Card className="px-4 py-3 flex flex-wrap items-center gap-3">
            <span className="text-sm text-gray-400 uppercase tracking-wider">
              Focus
            </span>
            <div className="flex flex-wrap gap-2">
              <button className={chipClasses}>All</button>
              <button className={chipClasses}>Projects</button>
              <button className={chipClasses}>Concepts</button>
              <button className={chipClasses}>People</button>
              <button className={chipClasses}>Documents</button>
            </div>

            <div className="ml-auto flex items-center gap-2 text-xs text-gray-400">
              <span>Layout</span>
              <Button variant="subtle" size="sm" className="px-3">
                Auto
              </Button>
            </div>
          </Card>

          {/* Main two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.1fr)] gap-6">
            {/* Graph canvas placeholder */}
            <Card className="h-[360px] lg:h-[420px] relative overflow-hidden px-4 py-4">
              <div className="relative h-full w-full border border-dashed border-border rounded-lg flex items-center justify-center">
                <div className="relative w-full h-full max-w-md max-h-md">
                <div className="absolute left-1/2 -translate-x-1/2 top-6">
                  <div className="px-3 py-1 rounded text-xs bg-accent/20 border border-accent/50 text-text">
                    Project: CDMA
                  </div>
                </div>

                <div className="absolute left-6 top-24">
                  <div className="px-3 py-1 rounded text-xs bg-surface2 border border-border text-muted">
                    Context windows
                  </div>
                </div>

                <div className="absolute right-6 top-28">
                  <div className="px-3 py-1 rounded text-xs bg-surface2 border border-border text-muted">
                    Architecture RFC
                  </div>
                </div>

                <div className="absolute left-1/2 -translate-x-1/2 bottom-10">
                  <div className="px-3 py-1 rounded text-xs bg-surface2 border border-border text-muted">
                    Jagan
                  </div>
                </div>

                  {/* Hint text */}
                  <div className="absolute inset-x-0 bottom-3 flex justify-center">
                    <p className="text-[11px] text-gray-400">
                      This is a placeholder visualization – we&apos;ll hook it to the real graph API.
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Right pane: details / list */}
            <div className="space-y-6">
              <Card className="px-4 py-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm text-gray-400 uppercase tracking-wider">
                    Pinned node
                  </h2>
                  <Button variant="ghost" size="sm" className="text-xs text-gray-400">
                    Change
                  </Button>
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-surface2 px-3 py-1 text-xs border border-border">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Project
                  </div>
                  <p className="mt-2 text-sm text-gray-300 font-medium">
                    CDMA – Contextual Digital Memory
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Central workspace that connects your chats, documents, and knowledge into a single
                    contextual graph.
                  </p>
                </div>
              </Card>

              <Card className="px-4 py-4 space-y-3">
                <h2 className="text-sm text-gray-400 uppercase tracking-wider">
                  Connected nodes
                </h2>
                <ul className="space-y-2 text-sm">
                  {mockNodes.map((node) => (
                    <li
                      key={node.id}
                      className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-surface2/70 cursor-pointer transition-colors"
                    >
                      <div>
                        <p className="font-medium text-gray-300">{node.label}</p>
                        <p className="text-xs text-gray-400 capitalize">{node.type}</p>
                      </div>
                      <span className="text-xs text-gray-400">View</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="px-4 py-4 space-y-2">
                <h2 className="text-sm text-gray-400 uppercase tracking-wider">
                  Recent relations
                </h2>
                <ul className="text-xs text-gray-400 space-y-1.5">
                  {mockRelations.map((r) => (
                    <li key={r}>• {r}</li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
          </>
          )}
        </div>
      </div>
    </div>
  );
};

export default KnowledgeGraph;