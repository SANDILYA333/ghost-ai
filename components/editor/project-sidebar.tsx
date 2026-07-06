"use client";

import { MoreHorizontal, Pencil, Plus, Trash2, Users, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import type { Project } from "@/hooks/use-project-dialogs";

/**
 * Floating overlay sidebar listing the user's projects. Slides in from
 * the left and never pushes editor content; closed by setting
 * `isOpen={false}`, the header close button, or — on mobile — by
 * tapping the backdrop scrim.
 */
export function ProjectSidebar({
  isOpen,
  onClose,
  onNewProject,
  projects = [],
  sharedProjects = [],
  onRename,
  onDelete,
  className,
}: ProjectSidebarProps) {
  return (
    <>
      {/* Mobile-only backdrop. Hidden on lg+ where the sidebar floats
          without occluding the rest of the canvas. */}
      <button
        type="button"
        aria-label="Close projects sidebar"
        onClick={onClose}
        tabIndex={isOpen ? 0 : -1}
        className={cn(
          "fixed inset-0 z-30 bg-black/40 backdrop-blur-sm transition-opacity duration-200 lg:hidden",
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
      />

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
            <TabsContent value="mine" className="flex-1 min-h-0 overflow-y-auto">
              {projects.length === 0 ? (
                <EmptyState
                  title="You haven't created any projects yet."
                  hint="Start a new design to get going."
                />
              ) : (
                <ul className="flex flex-col gap-1">
                  {projects.map((project) => (
                    <ProjectListItem
                      key={project.id}
                      project={project}
                      onRename={onRename}
                      onDelete={onDelete}
                    />
                  ))}
                </ul>
              )}
            </TabsContent>
            <TabsContent value="shared" className="flex-1 min-h-0 overflow-y-auto">
              {sharedProjects.length === 0 ? (
                <EmptyState
                  title="No projects have been shared with you."
                  hint="Collaborators will appear here."
                />
              ) : (
                <ul className="flex flex-col gap-1">
                  {sharedProjects.map((project) => (
                    <SharedProjectListItem key={project.id} project={project} />
                  ))}
                </ul>
              )}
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
    </>
  );
}

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNewProject?: () => void;
  projects?: Project[];
  sharedProjects?: Project[];
  onRename?: (project: Project) => void;
  onDelete?: (project: Project) => void;
  className?: string;
}

function EmptyState({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center text-sm text-muted-foreground">
      <p>{title}</p>
      <p className="text-xs text-muted-foreground/70">{hint}</p>
    </div>
  );
}

function ProjectListItem({
  project,
  onRename,
  onDelete,
}: {
  project: Project;
  onRename?: (project: Project) => void;
  onDelete?: (project: Project) => void;
}) {
  return (
    <li className="group/item relative flex items-center rounded-md px-2 py-1.5 text-sm hover:bg-muted">
      <span className="flex-1 truncate text-foreground">{project.name}</span>
      {project.isOwner && (onRename || onDelete) ? (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label={`Project actions for ${project.name}`}
                className="opacity-0 group-hover/item:opacity-100 focus-visible:opacity-100 data-[popup-open]:opacity-100"
              />
            }
          >
            <MoreHorizontal aria-hidden />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" sideOffset={4}>
            {onRename ? (
              <DropdownMenuItem onClick={() => onRename(project)}>
                <Pencil aria-hidden />
                Rename
              </DropdownMenuItem>
            ) : null}
            {onDelete ? (
              <DropdownMenuItem
                variant="destructive"
                onClick={() => onDelete(project)}
              >
                <Trash2 aria-hidden />
                Delete
              </DropdownMenuItem>
            ) : null}
          </DropdownMenuContent>
        </DropdownMenu>
      ) : null}
    </li>
  );
}

function SharedProjectListItem({ project }: { project: Project }) {
  return (
    <li className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-muted">
      <Users
        aria-hidden
        className="size-3.5 shrink-0 text-muted-foreground"
      />
      <span className="flex-1 truncate text-foreground">{project.name}</span>
    </li>
  );
}
