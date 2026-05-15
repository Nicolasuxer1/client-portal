import type { ReactNode } from "react";
import { dsTokens } from "@/lib/tokens";

interface TopBarProps {
  mobileMenuButton?: ReactNode;
}

export function TopBar({ mobileMenuButton }: TopBarProps = {}) {
  return (
    <header className="flex items-center justify-between gap-3 px-4 sm:px-6 lg:px-10 py-3 sm:py-4 border-b border-[var(--color-border)]">
      <div className="flex items-center gap-2 min-w-0">
        {mobileMenuButton}
        <div className="flex items-center gap-2 text-xs sm:text-sm text-[var(--color-text-muted)] min-w-0">
          <span className="truncate">{dsTokens.metadata.figmaFileName}</span>
          <span className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">v{dsTokens.metadata.version}</span>
        </div>
      </div>
      <a
        href={`https://www.figma.com/design/${dsTokens.metadata.figmaFileKey}`}
        target="_blank"
        rel="noreferrer"
        className="shrink-0 text-xs sm:text-sm text-[var(--color-brand-primary)] hover:underline whitespace-nowrap"
      >
        <span className="hidden sm:inline">Open in Figma ↗</span>
        <span className="sm:hidden">Figma ↗</span>
      </a>
    </header>
  );
}
