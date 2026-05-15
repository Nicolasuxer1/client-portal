const STYLES: Record<string, { bg: string; text: string; dot: string }> = {
  stable: {
    bg: "var(--color-green-50)",
    text: "var(--color-green-700)",
    dot: "var(--color-green-600)",
  },
  beta: {
    bg: "var(--color-yellow-50)",
    text: "var(--color-yellow-800)",
    dot: "var(--color-yellow-500)",
  },
  deprecated: {
    bg: "var(--color-red-50)",
    text: "var(--color-red-700)",
    dot: "var(--color-red-600)",
  },
};

export function StatusBadge({ status }: { status: "stable" | "beta" | "deprecated" }) {
  const style = STYLES[status] ?? STYLES.stable;
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full"
      style={{ background: style.bg, color: style.text }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: style.dot }} />
      {status}
    </span>
  );
}
