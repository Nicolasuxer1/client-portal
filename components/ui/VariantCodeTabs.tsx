"use client";

import { useState } from "react";
import type { ComponentVariant } from "@/lib/tokens";
import { CodeBlock } from "./CodeBlock";

export function VariantCodeTabs({ variants }: { variants: ComponentVariant[] }) {
  const [active, setActive] = useState(0);
  const current = variants[active] ?? variants[0];
  if (!current) return null;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-1 border-b border-[var(--color-border)] overflow-x-auto">
        {variants.map((v, i) => (
          <button
            key={v.name}
            type="button"
            onClick={() => setActive(i)}
            className={`px-3 py-2 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
              i === active
                ? "border-[var(--color-brand-primary)] text-[var(--color-text-primary)]"
                : "border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
            }`}
          >
            {v.name}
          </button>
        ))}
      </div>
      <CodeBlock code={current.tailwindCode} language="html" label={`${current.name} — Tailwind`} />
    </div>
  );
}
