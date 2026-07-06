"use client";

import { useState, useCallback } from "react";

export interface Project {
  id: string;
  name: string;
  slug: string;
  isOwner: boolean;
}

export interface UseProjectDialogsReturn {
  // Create dialog
  isCreateOpen: boolean;
  openCreate: () => void;
  closeCreate: () => void;

  // Rename dialog
  isRenameOpen: boolean;
  renameProject: Project | null;
  openRename: (project: Project) => void;
  closeRename: () => void;

  // Delete dialog
  isDeleteOpen: boolean;
  deleteProject: Project | null;
  openDelete: (project: Project) => void;
  closeDelete: () => void;

  // Form state
  createName: string;
  setCreateName: (name: string) => void;
  createSlug: string;
  renameName: string;
  setRenameName: (name: string) => void;
  renameSlug: string;

  // Loading states
  isCreating: boolean;
  setIsCreating: (loading: boolean) => void;
  isRenaming: boolean;
  setIsRenaming: (loading: boolean) => void;
  isDeleting: boolean;
  setIsDeleting: (loading: boolean) => void;

  // Submit handlers (to be wired to actions later)
  onCreateSubmit: () => void;
  onRenameSubmit: () => void;
  onDeleteSubmit: () => void;
}

/**
 * Hook to manage all project dialog states (create, rename, delete)
 * Includes form state, loading state, and slug generation
 */
export function useProjectDialogs(): UseProjectDialogsReturn {
  // Dialog states
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isRenameOpen, setIsRenameOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  // Project being renamed/deleted
  const [renameProject, setRenameProject] = useState<Project | null>(null);
  const [deleteProject, setDeleteProject] = useState<Project | null>(null);

  // Form states
  const [createName, setCreateName] = useState("");
  const [createSlug, setCreateSlug] = useState("");
  const [renameName, setRenameName] = useState("");
  const [renameSlug, setRenameSlug] = useState("");

  // Loading states
  const [isCreating, setIsCreating] = useState(false);
  const [isRenaming, setIsRenaming] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Slug generation helper
  const generateSlug = useCallback((name: string): string => {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  }, []);

  // Create dialog handlers
  const openCreate = useCallback(() => {
    setCreateName("");
    setCreateSlug("");
    setIsCreateOpen(true);
  }, []);

  const closeCreate = useCallback(() => {
    setIsCreateOpen(false);
    setCreateName("");
    setCreateSlug("");
  }, []);

  const handleCreateNameChange = useCallback(
    (name: string) => {
      setCreateName(name);
      setCreateSlug(generateSlug(name));
    },
    [generateSlug],
  );

  // Rename dialog handlers
  const openRename = useCallback((project: Project) => {
    setRenameProject(project);
    setRenameName(project.name);
    setRenameSlug(generateSlug(project.name));
    setIsRenameOpen(true);
  }, [generateSlug]);

  const closeRename = useCallback(() => {
    setIsRenameOpen(false);
    setRenameProject(null);
    setRenameName("");
    setRenameSlug("");
  }, []);

  const handleRenameNameChange = useCallback(
    (name: string) => {
      setRenameName(name);
      setRenameSlug(generateSlug(name));
    },
    [generateSlug],
  );

  // Delete dialog handlers
  const openDelete = useCallback((project: Project) => {
    setDeleteProject(project);
    setIsDeleteOpen(true);
  }, []);

  const closeDelete = useCallback(() => {
    setIsDeleteOpen(false);
    setDeleteProject(null);
  }, []);

  // Submit handlers (to be wired to actual actions later)
  const onCreateSubmit = useCallback(() => {
    // Will be wired to actual create action
    console.log("Create project:", { name: createName, slug: createSlug });
  }, [createName, createSlug]);

  const onRenameSubmit = useCallback(() => {
    // Will be wired to actual rename action
    console.log("Rename project:", renameProject?.id, { name: renameName, slug: renameSlug });
  }, [renameProject, renameName, renameSlug]);

  const onDeleteSubmit = useCallback(() => {
    // Will be wired to actual delete action
    console.log("Delete project:", deleteProject?.id);
  }, [deleteProject]);

  return {
    // Create dialog
    isCreateOpen,
    openCreate,
    closeCreate,

    // Rename dialog
    isRenameOpen,
    renameProject,
    openRename,
    closeRename,

    // Delete dialog
    isDeleteOpen,
    deleteProject,
    openDelete,
    closeDelete,

    // Form state
    createName,
    setCreateName: handleCreateNameChange,
    createSlug,
    renameName,
    setRenameName: handleRenameNameChange,
    renameSlug,

    // Loading states
    isCreating,
    setIsCreating,
    isRenaming,
    setIsRenaming,
    isDeleting,
    setIsDeleting,

    // Submit handlers
    onCreateSubmit,
    onRenameSubmit,
    onDeleteSubmit,
  };
}