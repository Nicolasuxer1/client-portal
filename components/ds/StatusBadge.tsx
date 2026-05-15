"use client";

import type { CSSProperties, ReactNode } from "react";

export type StatusBadgeVariant =
  | "success"
  | "pending"
  | "danger"
  | "neutral"
  | "info";

interface StatusBadgeProps {
  variant: StatusBadgeVariant;
  children: ReactNode;
  className?: string;
}

const STYLES: Record<
  StatusBadgeVariant,
  { bg: string; text: string; dot: string }
> = {
  success: {
    bg: "var(--color-green-50)",
    text: "var(--color-green-700)",
    dot: "var(--color-green-600)",
  },
  pending: {
    bg: "var(--color-yellow-50)",
    text: "var(--color-yellow-800)",
    dot: "var(--color-yellow-500)",
  },
  danger: {
    bg: "var(--color-red-50)",
    text: "var(--color-red-700)",
    dot: "var(--color-red-600)",
  },
  neutral: {
    bg: "var(--color-gray-100)",
    text: "var(--color-gray-700)",
    dot: "var(--color-gray-500)",
  },
  info: {
    bg: "var(--color-blue-50)",
    text: "var(--color-blue-700)",
    dot: "var(--color-blue-600)",
  },
};

export function StatusBadge({ variant, children, className }: StatusBadgeProps) {
  const s = STYLES[variant];
  const style: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    padding: "4px 10px",
    borderRadius: 9999,
    background: s.bg,
    color: s.text,
    fontFamily: "var(--font-sans)",
    fontSize: 12,
    fontWeight: 500,
    lineHeight: 1.2,
    whiteSpace: "nowrap",
  };
  return (
    <span className={className} style={style}>
      <span
        aria-hidden="true"
        style={{
          width: 6,
          height: 6,
          borderRadius: 9999,
          background: s.dot,
          flexShrink: 0,
        }}
      />
      {children}
    </span>
  );
}
