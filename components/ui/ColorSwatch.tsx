"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import type { ColorToken } from "@/lib/tokens";

export function ColorSwatch({ color }: { color: ColorToken }) {
  const [copied, setCopied] = useState<"light" | "dark" | "var" | null>(null);

  const copy = async (value: string, kind: "light" | "dark" | "var") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="rounded-xl border border-[var(--color-border)] overflow-hidden bg-[var(--color-surface)]">
      <div className="grid grid-cols-2">
        <div
          className="h-20 border-r border-[var(--color-border)]"
          style={{ background: color.light }}
          aria-label={`${color.name} light value`}
        />
        <div
          className="h-20"
          style={{ background: color.dark }}
          aria-label={`${color.name} dark value`}
        />
      </div>
      <div className="p-3 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-[var(--color-text-primary)]">{color.name}</span>
          <button
            type="button"
            onClick={() => copy(color.cssVar, "var")}
            className="text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] flex items-center gap-1"
            title="Copy CSS variable"
          >
            {copied === "var" ? <Check size={11} /> : <Copy size={11} />}
            <span className="font-mono">{color.cssVar}</span>
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <button
            type="button"
            onClick={() => copy(color.light, "light")}
            className="flex items-center justify-between px-2 py-1 rounded bg-[var(--color-surface-elevated)] hover:bg-[var(--color-gray-100)] transition-colors text-[var(--color-text-secondary)]"
            title="Copy light value"
          >
            <span>Light</span>
            <span className="font-mono">{color.light}</span>
          </button>
          <button
            type="button"
            onClick={() => copy(color.dark, "dark")}
            className="flex items-center justify-between px-2 py-1 rounded bg-[var(--color-surface-elevated)] hover:bg-[var(--color-gray-100)] transition-colors text-[var(--color-text-secondary)]"
            title="Copy dark value"
          >
            <span>Dark</span>
            <span className="font-mono">{color.dark}</span>
          </button>
        </div>
        {color.description && (
          <p className="text-xs text-[var(--color-text-muted)]">{color.description}</p>
        )}
      </div>
    </div>
  );
}
