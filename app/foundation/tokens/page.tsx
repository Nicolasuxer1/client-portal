import { dsTokens } from "@/lib/tokens";

export default function TokensPage() {
  return (
    <div className="flex flex-col gap-12 max-w-4xl">
      <header className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
          Foundation
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text-primary)] tracking-tight">
          Tokens
        </h1>
        <p className="text-base text-[var(--color-text-secondary)]">
          Border radius and shadow tokens used across the system. Shadow values change per theme to
          adapt depth to the active surface.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="section-title">Border radius</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {dsTokens.borderRadius.map((r) => (
            <div
              key={r.name}
              className="flex flex-col items-center gap-3 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
            >
              <div
                className="w-24 h-24 bg-[var(--color-brand-primary)]"
                style={{ borderRadius: r.value }}
              />
              <div className="text-center">
                <p className="text-sm font-medium text-[var(--color-text-primary)]">{r.name}</p>
                <p className="text-xs font-mono text-[var(--color-text-muted)]">{r.value}</p>
                <p className="text-xs font-mono text-[var(--color-text-muted)] mt-1">
                  {r.tailwindClass}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="section-title">Shadows</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {dsTokens.shadows.map((s) => (
            <div
              key={s.name}
              className="flex flex-col items-center gap-4 p-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]"
            >
              <div
                className="w-24 h-24 rounded-xl bg-[var(--color-surface)]"
                style={{ boxShadow: `var(${s.cssVar})` }}
              />
              <div className="text-center">
                <p className="text-sm font-medium text-[var(--color-text-primary)]">{s.name}</p>
                <p className="text-xs font-mono text-[var(--color-text-muted)] mt-1">
                  {s.tailwindClass}
                </p>
                {s.usage && (
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1">{s.usage}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
