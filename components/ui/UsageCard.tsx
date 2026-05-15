import { Check, X } from "lucide-react";

interface UsageCardProps {
  type: "do" | "dont";
  items: string[];
}

export function UsageCard({ type, items }: UsageCardProps) {
  const isDo = type === "do";
  const Icon = isDo ? Check : X;
  const accent = isDo ? "var(--color-success)" : "var(--color-danger)";
  const bg = isDo ? "var(--color-green-50)" : "var(--color-red-50)";

  return (
    <div
      className="rounded-xl border border-[var(--color-border)] p-5 flex flex-col gap-3"
      style={{ background: bg }}
    >
      <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: accent }}>
        <Icon size={16} />
        {isDo ? "Do" : "Don't"}
      </div>
      <ul className="flex flex-col gap-2 text-sm text-[var(--color-text-primary)]">
        {items.map((item, i) => (
          <li key={i} className="leading-snug">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
