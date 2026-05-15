export function ComponentPreview({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center rounded-xl bg-[var(--color-surface-elevated)] border border-[var(--color-border)] p-12 min-h-[200px]">
      {children}
    </div>
  );
}
