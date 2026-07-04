"use client";

import { motion } from "framer-motion";

/**
 * Signature visual element: an abstract data-pipeline diagram — nodes
 * connected by dashed flow-lines, referencing the structured, JSON-shaped
 * pipelines Maryam actually builds (tag list -> parser -> suggestion
 * engine -> structured output). Rendered quietly behind the hero copy.
 */
export function PipelineMotif({ className }: { className?: string }) {
  const nodes = [
    { x: 40, y: 200 },
    { x: 220, y: 90 },
    { x: 220, y: 310 },
    { x: 420, y: 200 },
    { x: 620, y: 110 },
    { x: 620, y: 290 },
    { x: 800, y: 200 },
  ];

  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [3, 4],
    [3, 5],
    [4, 6],
    [5, 6],
  ];

  return (
    <svg
      viewBox="0 0 840 400"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {edges.map(([a, b], i) => (
        <motion.line
          key={`${a}-${b}`}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="1.5"
          strokeDasharray="3 6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.3 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
      {nodes.map((n, i) => (
        <motion.circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={i === 3 ? 6 : 4}
          fill="currentColor"
          className={i === 3 ? "text-accent" : "text-subtle"}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </svg>
  );
}
