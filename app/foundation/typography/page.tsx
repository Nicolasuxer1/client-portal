"use client";

import { useState } from "react";
import { dsTokens } from "@/lib/tokens";

export default function TypographyPage() {
  const [sample, setSample] = useState("The quick brown fox jumps over the lazy dog");

  return (
    <div className="flex flex-col gap-10 max-w-4xl">
      <header className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
          Foundation
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text-primary)] tracking-tight">
          Typography
        </h1>
        <p className="text-base text-[var(--color-text-secondary)]">
          Greenspec uses the Geist font family across both the public website and the Client
          Portal. Edit the preview text below to see how every style behaves with your content.
        </p>
      </header>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-[var(--color-text-primary)]">Preview text</label>
        <input
          type="text"
          value={sample}
          onChange={(e) => setSample(e.target.value)}
          className="w-full px-3.5 py-2.5 text-sm bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-primary)] focus:ring-2 focus:ring-[var(--color-brand-primary)]/20 transition"
        />
      </div>

      <section className="flex flex-col gap-6">
        {dsTokens.typography.map((t) => (
          <div
            key={t.name}
            className="flex flex-col gap-3 p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-sm font-medium text-[var(--color-text-primary)]">{t.name}</span>
              <span className="text-xs font-mono text-[var(--color-text-muted)]">
                {t.fontSize} · {t.fontWeight} · lh {t.lineHeight}
              </span>
            </div>
            <p
              className="text-[var(--color-text-primary)]"
              style={{
                fontFamily: t.fontFamily,
                fontSize: t.fontSize,
                fontWeight: t.fontWeight,
                lineHeight: t.lineHeight,
                letterSpacing: t.letterSpacing,
              }}
            >
              {sample}
            </p>
            <code className="text-xs font-mono text-[var(--color-text-muted)] bg-[var(--color-surface-elevated)] px-2 py-1 rounded self-start">
              {t.tailwindClass}
            </code>
          </div>
        ))}
      </section>
    </div>
  );
}
