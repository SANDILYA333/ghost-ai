"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EditorNavbar } from "@/components/editor/editor-navbar";
import { EditorUserMenu } from "@/components/editor/editor-user-menu";
import { ProjectSidebar } from "@/components/editor/project-sidebar";
import { CreateProjectDialog } from "@/components/editor/create-project-dialog";
import { RenameProjectDialog } from "@/components/editor/rename-project-dialog";
import { DeleteProjectDialog } from "@/components/editor/delete-project-dialog";
import { useProjectDialogs, type Project } from "@/hooks/use-project-dialogs";

/**
 * Mock project data. Owned projects surface rename/delete actions in
 * the sidebar; shared/collaborator projects do not. This list is
 * replaced by a server query in a later feature.
 */
const initialProjects: Project[] = [
  { id: "p_1", name: "Event-driven checkout", slug: "event-driven-checkout", isOwner: true },
  { id: "p_2", name: "Internal analytics pipeline", slug: "internal-analytics-pipeline", isOwner: true },
  { id: "p_3", name: "Edge cache prototype", slug: "edge-cache-prototype", isOwner: true },
];

const initialSharedProjects: Project[] = [
  { id: "p_4", name: "Partner notifications", slug: "partner-notifications", isOwner: false },
  { id: "p_5", name: "Customer portal redesign", slug: "customer-portal-redesign", isOwner: false },
];

/**
 * Editor landing. Hosts the chrome (navbar + sidebar) and the
 * create/rename/delete dialogs wired through `useProjectDialogs`. The
 * canvas/AI workflows are implemented in later features.
 */
export default function EditorPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [sharedProjects] = useState<Project[]>(initialSharedProjects);

  const dialogs = useProjectDialogs();

  const onCreateSubmit = () => {
    const name = dialogs.createName.trim();
    if (!name) return;
    dialogs.setIsCreating(true);
    // Mock-only — no API call. Add to the local list so the user sees
    // the new entry reflected in the sidebar.
    setProjects((current) => [
      ...current,
      {
        id: `p_${current.length + 1}_${Date.now()}`,
        name,
        slug: dialogs.createSlug,
        isOwner: true,
      },
    ]);
    dialogs.setIsCreating(false);
    dialogs.closeCreate();
  };

  const onRenameSubmit = () => {
    if (!dialogs.renameProject) return;
    const name = dialogs.renameName.trim();
    if (!name || name === dialogs.renameProject.name) {
      dialogs.closeRename();
      return;
    }
    dialogs.setIsRenaming(true);
    const id = dialogs.renameProject.id;
    setProjects((current) =>
      current.map((p) =>
        p.id === id ? { ...p, name, slug: dialogs.renameSlug } : p,
      ),
    );
    dialogs.setIsRenaming(false);
    dialogs.closeRename();
  };

  const onDeleteSubmit = () => {
    if (!dialogs.deleteProject) return;
    dialogs.setIsDeleting(true);
    const id = dialogs.deleteProject.id;
    setProjects((current) => current.filter((p) => p.id !== id));
    dialogs.setIsDeleting(false);
    dialogs.closeDelete();
  };

  return (
    <div className="relative flex flex-1 flex-col">
      <EditorNavbar
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((open) => !open)}
        right={<EditorUserMenu />}
      />
      <main className="flex flex-1 items-center justify-center px-6">
        <div className="flex max-w-md flex-col items-center gap-4 text-center">
          <h1 className="text-2xl font-semibold text-foreground">
            Create a project or open an existing one
          </h1>
          <p className="text-sm text-muted-foreground">
            Start a new architecture workspace, or choose a project from the
            sidebar.
          </p>
          <Button
            size="lg"
            className="mt-2 gap-2"
            onClick={dialogs.openCreate}
          >
            <Plus aria-hidden />
            New Project
          </Button>
        </div>
      </main>
      <ProjectSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNewProject={dialogs.openCreate}
        projects={projects}
        sharedProjects={sharedProjects}
        onRename={dialogs.openRename}
        onDelete={dialogs.openDelete}
      />

      <CreateProjectDialog
        isOpen={dialogs.isCreateOpen}
        onClose={dialogs.closeCreate}
        name={dialogs.createName}
        onNameChange={dialogs.setCreateName}
        slug={dialogs.createSlug}
        isLoading={dialogs.isCreating}
        onSubmit={onCreateSubmit}
      />

      <RenameProjectDialog
        isOpen={dialogs.isRenameOpen}
        currentName={dialogs.renameProject?.name ?? null}
        name={dialogs.renameName}
        onNameChange={dialogs.setRenameName}
        isLoading={dialogs.isRenaming}
        onSubmit={onRenameSubmit}
        onClose={dialogs.closeRename}
      />

      <DeleteProjectDialog
        isOpen={dialogs.isDeleteOpen}
        projectName={dialogs.deleteProject?.name ?? null}
        isLoading={dialogs.isDeleting}
        onSubmit={onDeleteSubmit}
        onClose={dialogs.closeDelete}
      />
    </div>
  );
}
