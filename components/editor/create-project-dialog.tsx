"use client";

import * as React from "react";
import { useEffect, useCallback } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

interface CreateProjectDialogProps {
  isOpen: boolean;
  onClose: () => void;
  name: string;
  onNameChange: (name: string) => void;
  slug: string;
  isLoading: boolean;
  onSubmit: () => void;
}

/**
 * Dialog for creating a new project. Includes a project name input with
 * a live URL-friendly slug preview. The input is auto-focused when the
 * dialog opens.
 */
export function CreateProjectDialog({
  isOpen,
  onClose,
  name,
  onNameChange,
  slug,
  isLoading,
  onSubmit,
}: CreateProjectDialogProps) {
  const nameInputRef = React.useRef<HTMLInputElement | null>(null);

  const setInputRef = useCallback((node: HTMLInputElement | null) => {
    // The shadcn `Input` is typed as `React.ComponentProps<"input">`
    // (which expects an `HTMLInputElement` ref), but the underlying
    // base-ui primitive forwards `HTMLElement`. Cast through `unknown`
    // to bridge the two without touching the generated component.
    (nameInputRef as React.MutableRefObject<HTMLInputElement | null>).current = node;
  }, []);

  useEffect(() => {
    if (isOpen && nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Project</DialogTitle>
          <DialogDescription>
            Give your project a name. A URL-friendly slug will be generated
            automatically.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2">
          <label
            htmlFor="project-name"
            className="text-sm font-medium text-foreground"
          >
            Project Name
          </label>
          <Input
            ref={setInputRef}
            id="project-name"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="My Architecture Project"
            disabled={isLoading}
            autoComplete="off"
            onKeyDown={(e) => {
              if (e.key === "Enter" && name.trim() && !isLoading) {
                onSubmit();
              }
            }}
          />
          <p className="text-xs text-muted-foreground">
            {slug ? (
              <>
                Slug:{" "}
                <span className="font-mono text-foreground">
                  /{slug}
                </span>
              </>
            ) : (
              "Enter a project name to generate a slug"
            )}
          </p>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button
            onClick={onSubmit}
            disabled={isLoading || !name.trim()}
            className="gap-2"
          >
            <Plus aria-hidden />
            {isLoading ? "Creating..." : "Create Project"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
