import { dsTokens } from "@/lib/tokens";

export default function SpacingPage() {
  return (
    <div className="flex flex-col gap-10 max-w-4xl">
      <header className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
          Foundation
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text-primary)] tracking-tight">
          Spacing
        </h1>
        <p className="text-base text-[var(--color-text-secondary)]">
          Base 4px spacing scale. Use it for padding, margin, gap, and any positional offset across
          the design system.
        </p>
      </header>

      <section className="flex flex-col gap-3">
        {dsTokens.spacing.map((s) => (
          <div
            key={s.name}
            className="flex items-center gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
          >
            <div className="w-32 flex flex-col">
              <span className="text-sm font-medium text-[var(--color-text-primary)]">{s.name}</span>
              <span className="text-xs font-mono text-[var(--color-text-muted)]">
                {s.value} · {s.rem}
              </span>
            </div>
            <div className="flex-1 h-6 flex items-center">
              <div
                className="h-3 rounded bg-[var(--color-brand-primary)]"
                style={{ width: s.value }}
              />
            </div>
            <code className="text-xs font-mono text-[var(--color-text-muted)] bg-[var(--color-surface-elevated)] px-2 py-1 rounded">
              {s.tailwindClass}
            </code>
          </div>
        ))}
      </section>
    </div>
  );
}
