import type { Metadata } from "next";

import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import type { Appearance } from "@clerk/ui";
import { dark } from "@clerk/ui/themes";

import { geistSans, geistMono } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "ghost AI",
  description: "Real-time collaborative system design workspace.",
};

/**
 * Clerk appearance variables — bound to the app's existing CSS tokens so
 * the auth surface picks up our palette without any hardcoded colors.
 */
const clerkAppearance = {
  theme: dark,
  options: {
    logoPlacement: "none",
    socialButtonsPlacement: "top",
    socialButtonsVariant: "blockButton",
  },
  variables: {
    colorPrimary: "var(--accent-primary)",
    colorPrimaryForeground: "var(--bg-base)",
    colorBackground: "var(--bg-elevated)",
    colorInput: "var(--bg-subtle)",
    colorInputForeground: "var(--text-primary)",
    colorForeground: "var(--text-primary)",
    colorMuted: "var(--bg-subtle)",
    colorMutedForeground: "var(--text-secondary)",
    colorNeutral: "var(--text-muted)",
    colorBorder: "var(--border-default)",
    colorRing: "var(--accent-primary)",
    colorShadow: "var(--bg-base)",
    colorDanger: "var(--state-error)",
    colorSuccess: "var(--state-success)",
    colorWarning: "var(--state-warning)",
    borderRadius: "0.75rem",
    fontFamily: "var(--font-geist-sans)",
    fontFamilyButtons: "var(--font-geist-sans)",
  },
  elements: {
    rootBox: {
      width: "100%",
    },
    cardBox: {
      width: "100%",
    },
    card: {
      width: "100%",
      backgroundColor: "var(--bg-elevated)",
      border: "1px solid var(--border-default)",
      borderRadius: "1.125rem",
      boxShadow: "var(--shadow-auth-card)",
      overflow: "hidden",
    },
    header: {
      paddingTop: "2.375rem",
      paddingInline: "2.875rem",
      textAlign: "center",
    },
    headerTitle: {
      color: "var(--text-primary)",
      fontSize: "1.3125rem",
      fontWeight: "700",
      letterSpacing: "0",
      lineHeight: "1.2",
    },
    headerSubtitle: {
      color: "var(--text-secondary)",
      fontSize: "0.9375rem",
      lineHeight: "1.5",
    },
    main: {
      paddingInline: "2.875rem",
      paddingBottom: "2.25rem",
    },
    socialButtonsRoot: {
      gap: "0.625rem",
    },
    socialButtonsBlockButton: {
      height: "3.375rem",
      backgroundColor: "var(--bg-surface)",
      borderColor: "var(--border-default)",
      color: "var(--text-secondary)",
      fontSize: "0.9375rem",
      fontWeight: "500",
      "&:hover": {
        backgroundColor: "var(--bg-subtle)",
        borderColor: "var(--border-subtle)",
      },
    },
    lastAuthenticationStrategyBadge: {
      backgroundColor: "var(--bg-subtle)",
      borderColor: "var(--border-subtle)",
      color: "var(--text-secondary)",
    },
    dividerLine: {
      backgroundColor: "var(--border-default)",
    },
    dividerText: {
      color: "var(--text-secondary)",
    },
    formFieldLabel: {
      color: "var(--text-primary)",
      fontSize: "0.875rem",
      fontWeight: "600",
    },
    formFieldInput: {
      height: "3rem",
      backgroundColor: "var(--bg-subtle)",
      borderColor: "var(--border-default)",
      color: "var(--text-primary)",
      fontSize: "0.9375rem",
      "&::placeholder": {
        color: "var(--text-muted)",
      },
      "&:focus": {
        borderColor: "var(--accent-primary)",
        boxShadow: "0 0 0 1px var(--accent-primary)",
      },
    },
    formButtonPrimary: {
      height: "3.5rem",
      backgroundColor: "var(--accent-primary)",
      color: "var(--bg-base)",
      fontSize: "0.9375rem",
      fontWeight: "700",
      "&:hover": {
        backgroundColor: "var(--accent-primary)",
      },
    },
    footer: {
      backgroundColor: "var(--bg-surface)",
      borderTop: "1px solid var(--border-default)",
      paddingBlock: "1.375rem",
    },
    footerActionText: {
      color: "var(--text-secondary)",
    },
    footerActionLink: {
      color: "var(--accent-primary)",
      fontWeight: "700",
    },
  },
} satisfies Appearance;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={clerkAppearance}
      signInFallbackRedirectUrl="/"
      signUpFallbackRedirectUrl="/"
    >
      <html
        lang="en"
        className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col">{children}</body>
      </html>
    </ClerkProvider>
  );
}
