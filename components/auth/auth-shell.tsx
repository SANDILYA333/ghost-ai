import type { ReactNode } from "react";
import { FileText, Network, Sparkles, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Sparkles,
    title: "AI Architecture Generation",
    description:
      "Describe your system, AI maps it to nodes and edges on a live canvas.",
  },
  {
    icon: Network,
    title: "Real-time Collaboration",
    description:
      "Live cursors, presence indicators, and shared node editing across your team.",
  },
  {
    icon: FileText,
    title: "Instant Spec Generation",
    description:
      "Export a complete Markdown technical spec directly from the canvas graph.",
  },
];

/**
 * Two-panel auth layout.
 *
 * Large screens: a polished product panel and a centered Clerk form.
 * Small screens collapse to the form only.
 */
export function AuthShell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <main
      className={cn(
        "flex min-h-svh w-full bg-base text-copy-primary",
        className,
      )}
    >
      <aside className="hidden min-h-svh w-[45%] max-w-[43rem] flex-col justify-between border-r border-surface-border bg-surface px-16 py-14 lg:flex">
        <Brand />
        <HeroPanel />
        <Footnote />
      </aside>
      <section className="flex min-h-svh flex-1 items-center justify-center bg-base px-6 py-10 sm:px-10 lg:px-16">
        <div className="w-full max-w-[30rem]">{children}</div>
      </section>
    </main>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div
        aria-hidden
        className="size-7 rounded-lg bg-brand shadow-[0_0_22px_var(--accent-primary-dim)]"
      />
      <span className="text-base font-semibold tracking-normal text-copy-primary">
        Ghost AI
      </span>
    </div>
  );
}

function HeroPanel() {
  return (
    <div className="max-w-[38rem]">
      <h1 className="max-w-[28rem] text-[1.75rem] font-bold leading-tight tracking-normal text-copy-primary">
        Design systems at the speed of thought.
      </h1>
      <p className="mt-5 max-w-[35rem] text-base leading-7 text-copy-muted">
        Describe your architecture in plain English. Ghost AI maps it to a
        shared canvas your whole team can refine in real time.
      </p>
      <ul className="mt-14 space-y-8">
        {features.map(({ icon: Icon, title, description }) => (
          <li key={title} className="flex gap-5">
            <span className="grid size-6 shrink-0 place-items-center rounded-md border border-brand/30 bg-accent-dim text-brand">
              <Icon aria-hidden className="size-3.5" strokeWidth={2} />
            </span>
            <span>
              <span className="block text-base font-semibold leading-none text-copy-secondary">
                {title}
              </span>
              <span className="mt-2 block text-sm leading-6 text-copy-muted">
                {description}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Footnote() {
  return (
    <p className="text-xs text-copy-faint">
      &copy; 2026 Ghost AI. All rights reserved.
    </p>
  );
}
