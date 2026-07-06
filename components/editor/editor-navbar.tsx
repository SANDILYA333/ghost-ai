"use client";

import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Fixed-height top navbar for the editor chrome. Sits above all editor
 * content. The left section hosts the sidebar toggle, the center is
 * reserved for the active project title, and the right section is
 * reserved for project-level actions (share, AI, etc.) added in later
 * features.
 */
export function EditorNavbar({
  sidebarOpen,
  onToggleSidebar,
  center,
  right,
  className,
}: EditorNavbarProps) {
  return (
    <header
      className={cn(
        "flex h-12 shrink-0 items-center justify-between gap-4 border-b border-border bg-background/95 px-3 backdrop-blur",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
          onClick={onToggleSidebar}
        >
          {sidebarOpen ? (
            <PanelLeftClose aria-hidden />
          ) : (
            <PanelLeftOpen aria-hidden />
          )}
        </Button>
      </div>
      <div className="flex flex-1 items-center justify-center truncate">
        {center}
      </div>
      <div className="flex items-center gap-2">{right}</div>
    </header>
  );
}

interface EditorNavbarProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  /** Optional center-slot content (e.g. project title). */
  center?: React.ReactNode;
  /** Optional right-slot content (e.g. share/AI actions). */
  right?: React.ReactNode;
  className?: string;
}
