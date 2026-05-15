import type { ComponentProp } from "@/lib/tokens";

export function PropsTable({ props }: { props: ComponentProp[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--color-border)]">
      <table className="w-full min-w-[640px] text-sm">
        <thead className="bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)]">
          <tr>
            <th className="px-4 py-3 text-left font-medium">Prop</th>
            <th className="px-4 py-3 text-left font-medium">Type</th>
            <th className="px-4 py-3 text-left font-medium">Default</th>
            <th className="px-4 py-3 text-left font-medium">Description</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--color-border)]">
          {props.map((p) => (
            <tr key={p.name}>
              <td className="px-4 py-3 font-mono text-[var(--color-text-primary)]">{p.name}</td>
              <td className="px-4 py-3 text-[var(--color-text-secondary)]">
                <span className="font-mono">
                  {p.type === "enum" && p.options ? p.options.join(" | ") : p.type}
                </span>
              </td>
              <td className="px-4 py-3 text-[var(--color-text-secondary)] font-mono">
                {String(p.default)}
              </td>
              <td className="px-4 py-3 text-[var(--color-text-secondary)]">{p.description ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
