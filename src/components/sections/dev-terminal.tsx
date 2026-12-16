"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Terminal as TerminalIcon, X } from "lucide-react";
import { featuredProject, projects } from "@/data/projects";
import { skillGroups } from "@/data/content";
import { siteConfig } from "@/data/site";

type Entry = { command: string; output: string };

const commands = ["help", "whoami", "focus", "projects", "skills", "contact", "clear"];

function commandOutput(command: string) {
  switch (command) {
    case "help":
      return `Available commands:\n${commands.join("  ")}`;
    case "whoami":
      return "Maryam Sajjad — Undergraduate AI Engineer at GIKI. Building machine learning systems and full-stack software.";
    case "focus":
      return "Deep learning architectures · Agentic AI workflows · Real-time ICU surveillance pipelines · From-scratch systems engineering";
    case "projects":
      return [featuredProject, ...projects].map((project) => `→ ${project.name}`).join("\n");
    case "skills":
      return skillGroups.map((group) => `${group.label}: ${group.items.join(", ")}`).join("\n");
    case "contact":
      return `${siteConfig.email}\nGitHub: ${siteConfig.socials.github}\nLinkedIn: ${siteConfig.socials.linkedin}`;
    default:
      return `Command not found: ${command}. Type "help" to see available commands.`;
  }
}

export function DevTerminal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [entries, setEntries] = React.useState<Entry[]>([]);
  const [value, setValue] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const outputRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight;
  }, [entries]);

  function submitCommand(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const command = value.trim().toLowerCase();
    if (!command) return;
    setValue("");
    if (command === "clear") {
      setEntries([]);
      return;
    }
    setEntries((current) => [...current, { command, output: commandOutput(command) }]);
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm" />
        <Dialog.Content
          aria-label="Interactive developer terminal"
          className="fixed left-1/2 top-1/2 z-[81] w-[min(92vw,680px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/50 focus:outline-none"
        >
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <div className="flex items-center gap-2.5">
              <TerminalIcon className="h-4 w-4 text-accent" aria-hidden />
              <Dialog.Title className="font-mono text-sm text-foreground">maryam@portfolio:~</Dialog.Title>
              <Dialog.Description className="sr-only">
                Run help, whoami, focus, projects, skills, contact, or clear.
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button type="button" className="rounded-full p-1.5 text-muted transition-colors hover:bg-surface-2 hover:text-foreground" aria-label="Close terminal">
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>

          <div
            ref={outputRef}
            className="terminal-scrollbar h-[min(52vh,360px)] space-y-4 overflow-y-auto px-5 py-5 font-mono text-[12px] leading-relaxed sm:text-[13px]"
            role="log"
            aria-live="polite"
          >
            <p className="text-muted">Interactive portfolio terminal. Type <span className="text-accent">help</span> to get started.</p>
            {entries.map((entry, index) => (
              <div key={`${entry.command}-${index}`}>
                <p className="text-accent"><span className="text-subtle">$</span> {entry.command}</p>
                <pre className="mt-1 whitespace-pre-wrap font-mono text-muted">{entry.output}</pre>
              </div>
            ))}
          </div>

          <form onSubmit={submitCommand} className="flex items-center gap-3 border-t border-border bg-surface-2/70 px-5 py-4">
            <span className="font-mono text-accent" aria-hidden>$</span>
            <input
              ref={inputRef}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              className="min-w-0 flex-1 bg-transparent font-mono text-sm text-foreground outline-none placeholder:text-subtle"
              placeholder="enter a command"
              aria-label="Terminal command"
              autoComplete="off"
              spellCheck={false}
            />
            <button type="submit" className="rounded-full p-1 text-muted transition-colors hover:text-accent" aria-label="Run command">
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
