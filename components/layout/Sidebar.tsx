"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, ChevronRight, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { dsComponents, groupComponentsByCategory } from "@/lib/tokens";
import { StatusBadge } from "@/components/ui/StatusBadge";

const FOUNDATION = [
  { href: "/foundation/colors", label: "Colors" },
  { href: "/foundation/typography", label: "Typography" },
  { href: "/foundation/spacing", label: "Spacing" },
  { href: "/foundation/tokens", label: "Tokens" },
];

const DEMO_SCREENS = [
  { href: "/demo/dashboard", label: "Dashboard" },
];

const CATEGORY_LABEL: Record<string, string> = {
  forms: "Forms",
  navigation: "Navigation",
  feedback: "Feedback",
  "data-display": "Data display",
  overlay: "Overlay",
};

interface SidebarProps {
  onNavigate?: () => void;
  mobileCloseButton?: React.ReactNode;
}

export function Sidebar({ onNavigate, mobileCloseButton }: SidebarProps = {}) {
  const pathname = usePathname();
  const componentsByCat = groupComponentsByCategory(dsComponents.components);
  const [open, setOpen] = useState<Record<string, boolean>>({
    foundation: true,
    demo: true,
    ...Object.fromEntries(Object.keys(componentsByCat).map((k) => [k, true])),
  });

  const toggle = (key: string) => setOpen((s) => ({ ...s, [key]: !s[key] }));

  return (
    <aside className="w-64 h-full shrink-0 border-r border-[var(--color-border)] bg-[var(--color-surface)] flex flex-col">
      <div className="flex items-center justify-between gap-3 px-5 py-6 border-b border-[var(--color-border)]">
        <Link href="/" className="block flex-1 min-w-0" onClick={onNavigate}>
          <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">Greenspec</p>
          <p className="text-base font-semibold text-[var(--color-text-primary)] mt-0.5">Design System</p>
        </Link>
        {mobileCloseButton}
        <ThemeIconButton />
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-1">
        <SidebarLink href="/" label="Overview" active={pathname === "/"} onClick={onNavigate} />

        <button
          type="button"
          onClick={() => toggle("foundation")}
          className="flex items-center gap-1 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
        >
          {open.foundation ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          Foundation
        </button>
        {open.foundation && (
          <div className="flex flex-col gap-0.5 ml-2">
            {FOUNDATION.map((item) => (
              <SidebarLink
                key={item.href}
                href={item.href}
                label={item.label}
                active={pathname === item.href}
                onClick={onNavigate}
              />
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => toggle("demo")}
          className="flex items-center gap-1 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
        >
          {open.demo ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          Demo
        </button>
        {open.demo && (
          <div className="flex flex-col gap-0.5 ml-2">
            {DEMO_SCREENS.map((item) => (
              <SidebarLink
                key={item.href}
                href={item.href}
                label={item.label}
                active={pathname === item.href}
                onClick={onNavigate}
              />
            ))}
          </div>
        )}

        {Object.entries(componentsByCat).map(([category, items]) => (
          <div key={category} className="flex flex-col gap-0.5">
            <button
              type="button"
              onClick={() => toggle(category)}
              className="flex items-center gap-1 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              {open[category] ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
              {CATEGORY_LABEL[category] ?? category}
            </button>
            {open[category] && (
              <div className="flex flex-col gap-0.5 ml-2">
                {items.map((c) => {
                  const href = `/components/${c.slug}`;
                  return (
                    <SidebarLink
                      key={c.slug}
                      href={href}
                      label={c.name}
                      active={pathname === href}
                      onClick={onNavigate}
                      badge={c.status === "stable" ? null : <StatusBadge status={c.status} />}
                    />
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </nav>

    </aside>
  );
}

function ThemeIconButton() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    // Render a placeholder of the same size to prevent layout shift before hydration.
    return <span aria-hidden="true" className="inline-block w-9 h-9 shrink-0" />;
  }

  const isDark = resolvedTheme === "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className="inline-flex items-center justify-center w-9 h-9 shrink-0 rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-gray-100)] hover:text-[var(--color-text-primary)] transition-colors"
    >
      {isDark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
    </button>
  );
}

interface SidebarLinkProps {
  href: string;
  label: string;
  active: boolean;
  badge?: React.ReactNode;
  onClick?: () => void;
}

function SidebarLink({ href, label, active, badge, onClick }: SidebarLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`flex items-center justify-between px-3 py-1.5 rounded-md text-sm transition-colors ${
        active
          ? "bg-[var(--color-gray-100)] text-[var(--color-text-primary)] font-medium"
          : "text-[var(--color-text-secondary)] hover:bg-[var(--color-gray-100)] hover:text-[var(--color-text-primary)]"
      }`}
    >
      <span>{label}</span>
      {badge}
    </Link>
  );
}
