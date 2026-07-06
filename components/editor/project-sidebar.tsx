"use client";

import { Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

/**
 * Floating overlay sidebar listing the user's projects. Slides in from
 * the left and never pushes editor content; closed by setting
 * `isOpen={false}` or via the header close button.
 */
export function ProjectSidebar({
  isOpen,
  onClose,
  onNewProject,
  className,
}: ProjectSidebarProps) {
  return (
    <aside
      aria-hidden={!isOpen}
      className={cn(
        "pointer-events-none fixed inset-y-3 left-3 z-40 flex w-72 flex-col rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl shadow-black/40 transition-transform duration-200 ease-out",
        isOpen ? "translate-x-0" : "-translate-x-[calc(100%+1.5rem)]",
        className,
      )}
    >
      <div className="pointer-events-auto flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <h2 className="text-sm font-semibold text-foreground">Projects</h2>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Close projects sidebar"
            onClick={onClose}
          >
            <X aria-hidden />
          </Button>
        </div>

        <Tabs
          defaultValue="mine"
          className="flex flex-1 min-h-0 flex-col gap-3 px-4 py-3"
        >
          <TabsList className="w-full">
            <TabsTrigger value="mine">My Projects</TabsTrigger>
            <TabsTrigger value="shared">Shared</TabsTrigger>
          </TabsList>
          <TabsContent
            value="mine"
            className="flex flex-1 flex-col items-center justify-center gap-2 text-center text-sm text-muted-foreground"
          >
            <p>You haven&apos;t created any projects yet.</p>
            <p className="text-xs text-muted-foreground/70">
              Start a new design to get going.
            </p>
          </TabsContent>
          <TabsContent
            value="shared"
            className="flex flex-1 flex-col items-center justify-center gap-2 text-center text-sm text-muted-foreground"
          >
            <p>No projects have been shared with you.</p>
            <p className="text-xs text-muted-foreground/70">
              Collaborators will appear here.
            </p>
          </TabsContent>
        </Tabs>

        <div className="border-t border-border p-3">
          <Button
            variant="default"
            className="w-full"
            onClick={onNewProject}
          >
            <Plus aria-hidden />
            New Project
          </Button>
        </div>
      </div>
    </aside>
  );
}

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNewProject?: () => void;
  className?: string;
}
