"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Database,
  Sparkles,
  BrainCircuit,
  Server,
  Container,
  DatabaseZap,
  Cloud,
  Activity,
} from "lucide-react";

const stages = [
  { key: "dataset", label: "790K+ ICU Dataset", icon: Database },
  { key: "cleaning", label: "Data Cleaning", icon: Sparkles },
  { key: "features", label: "Feature Engineering", icon: BrainCircuit },
  { key: "model", label: "Machine Learning Model", icon: BrainCircuit },
  { key: "api", label: "FastAPI REST API", icon: Server },
  { key: "docker", label: "Docker Container", icon: Container },
  { key: "db", label: "PostgreSQL Database", icon: DatabaseZap },
  { key: "deploy", label: "Render Deployment", icon: Cloud },
  { key: "results", label: "Prediction Results", icon: Activity },
];

export function ArchitectureDiagram() {
  return (
    <div className="relative rounded-3xl border border-border bg-surface p-6 md:p-8">
      <ol className="relative flex flex-col gap-0">
        {stages.map((stage, i) => (
          <li key={stage.key} className="relative">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors hover:bg-surface-2"
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  i === 3
                    ? "border-accent/40 bg-accent-soft text-accent"
                    : "border-border-strong bg-surface-2 text-muted group-hover:border-accent/40 group-hover:text-accent"
                }`}
              >
                <stage.icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </span>
              <span className="font-mono text-[13.5px] text-foreground">{stage.label}</span>
            </motion.div>

            {i < stages.length - 1 && (
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.05 + 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="ml-[38px] h-6 w-px origin-top bg-gradient-to-b from-accent/50 to-border-strong"
                aria-hidden="true"
              />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
