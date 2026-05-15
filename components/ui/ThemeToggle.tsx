"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  // Hydration guard for next-themes: theme is unknown on the server, so we
  // render a placeholder until the client takes over.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[var(--color-text-muted)] w-full">
        <span className="w-4 h-4" />
        <span>Theme</span>
      </div>
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-gray-100)] transition-colors w-full"
      aria-label="Toggle theme"
    >
      {isDark ? (
        <>
          <Sun size={16} /> Light mode
        </>
      ) : (
        <>
          <Moon size={16} /> Dark mode
        </>
      )}
    </button>
  );
}
