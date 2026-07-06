# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase
- Feature 04 (Project Dialogs) — complete

## Current Goal
- TBD

## In Progress

- None.

## Next Up
- TBD

## Completed

- Feature 01: Design System — shadcn 4.13.0 (base-nova style) initialized with `npx shadcn@latest init --defaults`; auto-detected Next.js 16 + Tailwind v4 + `@/*` alias. Dependencies installed: @base-ui/react ^1.6.0, class-variance-authority, clsx, lucide-react ^1.23.0, tailwind-merge, tw-animate-css. `components.json` written (style: base-nova, baseColor: neutral, cssVariables: true, iconLibrary: lucide). `lib/utils.ts` created with `cn()` (clsx + twMerge). shadcn components installed via `npx shadcn@latest add`: button, card, dialog, input, tabs, textarea, scroll-area (all in `components/ui/`). `app/globals.css` updated for dark-only: light `:root` values replaced with the dark values that shadcn ships in its `.dark` block; the `.dark` selector was removed and `<html className="dark">` is set statically in `app/layout.tsx` so any `dark:` variant utilities in the generated components still match. TypeScript, ESLint, and `npm run build` all pass.
- Feature 02: Editor Chrome — `components/editor/editor-navbar.tsx` (fixed top bar, h-12, left/center/right slots, sidebar toggle button with `PanelLeftOpen`/`PanelLeftClose` icons based on `sidebarOpen`) and `components/editor/project-sidebar.tsx` (floating overlay `fixed inset-y-3 left-3 z-40 w-72`, `rounded-2xl border border-border bg-popover`, `pointer-events-none` on the wrapper with `pointer-events-auto` on the inner content so it never blocks canvas clicks, `translate-x` slide animation from `-translate-x-[calc(100%+1.5rem)]` closed to `translate-x-0` open, `Projects` header with X close button, shadcn `Tabs` for `My Projects`/`Shared` each with an empty placeholder state, full-width `New Project` button with `Plus` icon at the bottom) added. Dialog pattern confirmed ready via the existing `components/ui/dialog.tsx` (full `Dialog`/`DialogContent`/`DialogHeader`/`DialogFooter`/`DialogTitle`/`DialogDescription`/`DialogTrigger`/`DialogClose` API surface, already styled with the dark theme tokens — `bg-popover`, `text-popover-foreground`, `ring-foreground/10`). Chrome is mounted in the root layout via `components/editor/editor-chrome.tsx`, a client component that wraps children in a `SidebarProvider` (defined in `hooks/use-sidebar.tsx` — exposes `useSidebar()` returning `{ open, setOpen, toggle }`) and renders the navbar + sidebar. `app/layout.tsx` is still a server component; only the chrome wrapper carries `"use client"`. `app/page.tsx` simplified to a small static landing that renders the centered heading inside the chrome-provided flex column. TypeScript and ESLint clean.
- Feature 02: Editor Chrome — EditorNavbar (fixed top bar with PanelLeftOpen/PanelLeftClose toggle) and ProjectSidebar (fixed overlay, slides from left, Projects title + close button, My Projects/Shared tabs with empty states, New Project button) added to components/editor/. Dialog pattern confirmed ready via existing components/ui/dialog.tsx. TypeScript and ESLint clean.
- Feature 03: Auth — `app/layout.tsx` wrapped in `ClerkProvider` with the `dark` theme from `@clerk/ui/themes` and a full `appearance` mapping that binds Clerk's variables (`colorPrimary`, `colorBackground`, `colorInput*`, `colorText*`, `colorNeutral`, `colorDanger`/`Success`/`Warning`, `borderRadius`) and `elements` (`card`, `formButtonPrimary`) to the app's CSS variables (`--accent-primary`, `--bg-elevated`, `--bg-surface`, `--text-primary`, `--text-secondary`, `--text-muted`, `--state-error`, `--state-success`, `--state-warning`) — no hardcoded colors. Sign-in and sign-up are Clerk catch-alls at `app/sign-in/[[...sign-in]]/page.tsx` and `app/sign-up/[[...sign-up]]/page.tsx`, both wrapped in the two-panel `AuthShell` (`components/auth/auth-shell.tsx`): left aside with a compact `g` brand mark, single-line tagline, and short text-only feature list (large screens only — `hidden … lg:flex`); right section with the centered Clerk form. No gradients, hero, or feature cards. Root `app/page.tsx` reads `auth()` and redirects to `/editor` for signed-in users, `/sign-in` for everyone else. `proxy.ts` at the project root uses `clerkMiddleware`; `isPublicRoute` is a `createRouteMatcher` function (passed directly, not in an array, so the array-element type narrowing in `RouteMatcherParam` does not drop the function variant) that returns true for `NEXT_PUBLIC_CLERK_SIGN_IN_URL` and `NEXT_PUBLIC_CLERK_SIGN_UP_URL` (and their sub-paths), and `auth.protect()` runs for every other path. `components/editor/editor-user-menu.tsx` is Clerk's `UserButton` with size-only element overrides (`userButtonBox`/`userButtonTrigger` set to `size-7 rounded-md overflow-hidden`) — no internal customization, default menu/profile flows intact — and is mounted in the editor navbar's `right` slot from `app/editor/page.tsx`. `@clerk/nextjs` and `@clerk/ui` are already direct dependencies; no new env vars introduced. `npm run build` and `npx eslint` pass on every touched file.
- Feature 04: Project Dialogs — `hooks/use-project-dialogs.ts` (single hook owns create/rename/delete dialog + form + loading state, plus a slug generator that lowercases, strips non-`[a-z0-9\s-]`, collapses whitespace and dashes, and trims leading/trailing dashes) and `components/editor/create-project-dialog.tsx` (name input with live slug preview, auto-focus on open, Enter-to-submit, Cancel + `Create Project` actions; `slug` shown as `/<slug>` once the name produces one), `components/editor/rename-project-dialog.tsx` (prefilled with current name, description shows the current name as context, auto-focus + select-all on open, Enter-to-submit, Save button disabled until the name is non-empty and different from the current one), and `components/editor/delete-project-dialog.tsx` (no input, destructive confirmation that names the project, Cancel + destructive `Delete Project` button) added. `components/editor/project-sidebar.tsx` now takes `projects` / `sharedProjects` / `onRename` / `onDelete` props (typed against the hook's `Project` shape), renders the owned list with a `DropdownMenu` of `Rename` / `Delete` actions (hover-revealed via `opacity-0 group-hover/item:opacity-100 focus-visible:opacity-100 data-[popup-open]:opacity-100`), and renders shared projects with a `Users` icon and no actions. A mobile-only backdrop button (`lg:hidden`, dark scrim with backdrop-blur) closes the sidebar on tap-outside. `app/editor/page.tsx` renders the spec'd editor home — `Create a project or open an existing one` heading, `Start a new architecture workspace, or choose a project from the sidebar.` description, `New Project` button with `Plus` icon — and wires the hook to all three dialogs and to the sidebar's create / rename / delete entry points; the page keeps a small mock list (3 owned, 2 shared) and create/rename/delete mutate that list only — no API calls. `npx tsc --noEmit`, `npx eslint`, and `npm run build` all pass on every touched file; the static build of `/editor` contains the expected heading and description text.


## In Progress

- None.

## Next Up
- TBD



## Open Questions

- None yet.

## Architecture Decisions

- shadcn/ui over Tailwind v4 (CSS-based token config via @theme inline in globals.css, no tailwind.config.js).
- Dark-only theme: shadcn :root variables set to dark values directly — no .dark class switching. A static `dark` class is added to `<html>` so `dark:` variant utilities inside generated components still resolve.
- Do not modify generated components/ui/* files after shadcn installation.
- Next.js 16 uses proxy.ts (not middleware.ts) — same API, renamed to reflect its purpose.
- shadcn 4.13 (base-nova) uses @base-ui/react primitives, not Radix. Components consume shadcn's standard token names (`background`, `foreground`, `primary`, `card`, etc.) — overriding the values in `:root` to match the project's palette (see ui-context.md) is preferred over renaming tokens, since renaming would require editing generated `components/ui/*` files.
- Clerk auth is wired through `proxy.ts` (not `middleware.ts`) using `clerkMiddleware` and `createRouteMatcher`. Public routes are derived from `NEXT_PUBLIC_CLERK_SIGN_IN_URL` / `NEXT_PUBLIC_CLERK_SIGN_UP_URL`; `auth.protect()` guards everything else. The matcher function is passed directly to `createRouteMatcher` — the array variant narrows element types to `RegExp | RouteMatcherWithNextTypedRoutes` and drops the function overload.
- Clerk's UI is themed by binding the `appearance.variables` and `appearance.elements` map to the app's existing CSS custom properties (`--accent-primary`, `--bg-elevated`, `--bg-surface`, `--text-*`, `--state-*`) rather than hardcoding colors, so the auth surface tracks the project palette through `globals.css`.

## Session Notes

- Using Next.js 16.2.10 with React 19 and Tailwind CSS v4.
- shadcn version 4.13.0 was used; it auto-detected Tailwind v4 and installed base-ui primitives (style: base-nova).
- lucide-react ^1.23.0 installed as a direct dependency.
- @clerk/nextjs ^7.5.12 and @clerk/ui ^1.24.1 installed.
- @liveblocks/node installed alongside existing @liveblocks/client, @liveblocks/react, @liveblocks/react-flow, @liveblocks/react-ui. Liveblocks client uses lazy init (getLiveblocks()) to avoid key validation errors at build time.
- @vercel/blob ^2.3.3 installed. BLOB_READ_WRITE_TOKEN set in .env.local.
- @trigger.dev/sdk ^4.4.4 installed. trigger.config.ts reads project ref from TRIGGER_PROJECT_REF env var. TRIGGER_SECRET_KEY must be set in .env.local for triggering tasks from server code. Run `npx trigger.dev@latest dev` for local development; deploy with `npx trigger.dev@latest deploy`.
- Prisma 7.8.0 — generated client goes to app/generated/prisma/; import PrismaClient from @/app/generated/prisma/client (no index.ts in v7). Constructor always requires { adapter } argument. @prisma/adapter-pg used for all connections.
- prisma.config.ts uses schema: "prisma/" (multi-file schema) and reads DATABASE_URL from .env via dotenv.