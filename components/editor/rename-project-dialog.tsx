"use client";

import * as React from "react";
import { useEffect, useCallback } from "react";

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

interface RenameProjectDialogProps {
  isOpen: boolean;
  currentName: string | null;
  name: string;
  onNameChange: (name: string) => void;
  isLoading: boolean;
  onSubmit: () => void;
  onClose: () => void;
}

/**
 * Dialog for renaming a project. The input is prefilled with the
 * current name, auto-focused when the dialog opens, and submits on
 * Enter. The description shows the current name as context.
 */
export function RenameProjectDialog({
  isOpen,
  currentName,
  name,
  onNameChange,
  isLoading,
  onSubmit,
  onClose,
}: RenameProjectDialogProps) {
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  // The shadcn `Input` is typed as `React.ComponentProps<"input">`
  // (which expects an `HTMLInputElement` ref), but the underlying
  // base-ui primitive forwards `HTMLElement`. Cast through `unknown`
  // to bridge the two without touching the generated component.
  const setInputRef = useCallback((node: HTMLInputElement | null) => {
    (inputRef as React.MutableRefObject<HTMLInputElement | null>).current = node;
  }, []);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isOpen]);

  const trimmed = name.trim();
  const canSubmit =
    !isLoading && trimmed.length > 0 && trimmed !== currentName;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename Project</DialogTitle>
          <DialogDescription>
            {currentName ? (
              <>
                Renaming{" "}
                <span className="font-medium text-foreground">
                  {currentName}
                </span>
                . Enter a new name below.
              </>
            ) : (
              "Enter a new name for this project."
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2">
          <label
            htmlFor="rename-project-name"
            className="text-sm font-medium text-foreground"
          >
            Project Name
          </label>
          <Input
            ref={setInputRef}
            id="rename-project-name"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="Project name"
            disabled={isLoading}
            autoComplete="off"
            onKeyDown={(e) => {
              if (e.key === "Enter" && canSubmit) {
                onSubmit();
              }
            }}
          />
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button onClick={onSubmit} disabled={!canSubmit}>
            {isLoading ? "Saving..." : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
