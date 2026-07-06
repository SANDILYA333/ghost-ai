"use client";

import { UserButton } from "@clerk/nextjs";

/**
 * Profile/Auth control for the editor navbar's right slot. Wraps
 * Clerk's `UserButton` with no additional customization — Clerk's
 * default user menu and profile flows remain intact.
 */
export function EditorUserMenu() {
  return (
    <UserButton
      appearance={{
        elements: {
          userButtonBox: "size-7",
          userButtonTrigger: "size-7 rounded-md overflow-hidden",
        },
      }}
    />
  );
}
