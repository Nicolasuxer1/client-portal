"use client";

import { useState } from "react";
import type { ComponentVariant } from "@/lib/tokens";

interface ComponentDemoProps {
  variants: ComponentVariant[];
}

export function ComponentDemo({ variants }: ComponentDemoProps) {
  const [active, setActive] = useState(0);
  const current = variants[active] ?? variants[0];
  if (!current) return null;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {variants.map((v, i) => (
          <button
            key={v.name}
            type="button"
            onClick={() => setActive(i)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
              i === active
                ? "bg-[var(--color-brand-primary)] text-white"
                : "bg-[var(--color-surface-elevated)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
            }`}
          >
            {v.name}
          </button>
        ))}
      </div>
      <div
        className="flex items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-12 min-h-[200px]"
        dangerouslySetInnerHTML={{ __html: current.tailwindCode }}
      />
    </div>
  );
}
