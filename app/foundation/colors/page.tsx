import { ColorSwatch } from "@/components/ui/ColorSwatch";
import { dsTokens, groupColorsByFamily } from "@/lib/tokens";

const FAMILY_LABEL: Record<string, string> = {
  background: "Background",
  gray: "Gray",
  green: "Primary Green",
  secondary: "Secondary",
  blue: "Blue",
  yellow: "Yellow",
  red: "Red",
  info: "Info",
};

export default function ColorsPage() {
  const families = groupColorsByFamily(dsTokens.colors);

  return (
    <div className="flex flex-col gap-12 max-w-5xl">
      <header className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
          Foundation
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text-primary)] tracking-tight">Colors</h1>
        <p className="text-base text-[var(--color-text-secondary)]">
          Every color exposes both Light and Dark values. Click any value to copy it. Use the
          semantic tokens (brand-primary, text-primary, surface, etc.) instead of raw palette colors
          whenever possible.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="section-title">Semantic colors</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {dsTokens.semanticColors.map((sc) => {
            const resolved = sc.light.startsWith("var(")
              ? dsTokens.colors.find((c) => sc.light.includes(c.cssVar))
              : undefined;
            return (
              <div
                key={sc.name}
                className="rounded-xl border border-[var(--color-border)] p-4 flex flex-col gap-2 bg-[var(--color-surface)]"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-8 w-8 rounded-md border border-[var(--color-border)]"
                    style={{ background: `var(${sc.cssVar})` }}
                  />
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-[var(--color-text-primary)]">
                      {sc.name}
                    </span>
                    <span className="text-xs font-mono text-[var(--color-text-muted)]">
                      {sc.cssVar}
                    </span>
                  </div>
                </div>
                {resolved && (
                  <p className="text-xs text-[var(--color-text-muted)]">→ {resolved.name}</p>
                )}
                {sc.description && (
                  <p className="text-xs text-[var(--color-text-secondary)]">{sc.description}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {Object.entries(families).map(([family, colors]) => (
        <section key={family} className="flex flex-col gap-4">
          <h2 className="section-title">{FAMILY_LABEL[family] ?? family}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {colors.map((c) => (
              <ColorSwatch key={c.name} color={c} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
