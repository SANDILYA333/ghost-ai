"use client";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface DeleteProjectDialogProps {
  isOpen: boolean;
  projectName: string | null;
  isLoading: boolean;
  onSubmit: () => void;
  onClose: () => void;
}

/**
 * Destructive confirmation dialog for deleting a project. Has no input
 * — the user just confirms by clicking the destructive action button.
 */
export function DeleteProjectDialog({
  isOpen,
  projectName,
  isLoading,
  onSubmit,
  onClose,
}: DeleteProjectDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Project</DialogTitle>
          <DialogDescription>
            {projectName ? (
              <>
                Are you sure you want to delete{" "}
                <span className="font-medium text-foreground">
                  {projectName}
                </span>
                ? This action cannot be undone.
              </>
            ) : (
              "Are you sure you want to delete this project? This action cannot be undone."
            )}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={onSubmit}
            disabled={isLoading}
            className="gap-2"
          >
            <Trash2 aria-hidden />
            {isLoading ? "Deleting..." : "Delete Project"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
