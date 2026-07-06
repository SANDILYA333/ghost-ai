"use client";

import { useState } from "react";

import { EditorNavbar } from "@/components/editor/editor-navbar";
import { EditorUserMenu } from "@/components/editor/editor-user-menu";
import { ProjectSidebar } from "@/components/editor/project-sidebar";

/**
 * Editor landing — currently a minimal shell that hosts the chrome
 * (navbar + sidebar) while the canvas/AI workflows are implemented in
 * later features. The shell still demonstrates the auth-gated state:
 * unauthenticated visitors are redirected to `/sign-in` by the proxy,
 * and the navbar's `right` slot surfaces the `UserButton`.
 */
export default function EditorPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="relative flex flex-1 flex-col">
      <EditorNavbar
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((open) => !open)}
        right={<EditorUserMenu />}
      />
      <main className="flex flex-1 items-center justify-center">
        <h1 className="text-2xl font-semibold text-foreground">ghost AI</h1>
      </main>
      <ProjectSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
    </div>
  );
}
