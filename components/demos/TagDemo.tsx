"use client";

import { useState, type CSSProperties } from "react";

type Color = "green" | "yellow" | "blue" | "red" | "gray";
type Size = "sm" | "md";

const COLORS: Color[] = ["green", "yellow", "blue", "red", "gray"];
const SIZES: Size[] = ["sm", "md"];

const PALETTE: Record<Color, string> = {
  green: "green",
  yellow: "yellow",
  blue: "blue",
  red: "red",
  gray: "secondary",
};

function tagStyle(color: Color, size: Size): CSSProperties {
  const p = PALETTE[color];
  // Gray uses secondary-200 for bg per Figma (#E7E7E5) and gray-900 for text
  const bg = color === "gray" ? "var(--color-secondary-200)" : `var(--color-${p}-100)`;
  const text = color === "gray" ? "var(--color-gray-900)" : `var(--color-${p}-900)`;
  return {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    padding: size === "sm" ? "0 8px" : "4px 8px",
    height: size === "sm" ? 20 : undefined,
    background: bg,
    color: text,
    borderRadius: 4,
    fontFamily: "var(--font-sans)",
    fontSize: size === "sm" ? 10 : 14,
    fontWeight: 500,
    lineHeight: 1.2,
    boxSizing: "border-box",
  };
}

export function TagDemo() {
  const [label, setLabel] = useState("PLACEHOLDER");

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="flex flex-col gap-2 sm:col-span-2">
          <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
            Label
          </span>
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-primary)] focus:border-2 transition"
          />
        </div>
        <ControlGroup label="Tip">
          <span className="text-xs text-[var(--color-text-muted)] leading-snug">
            Tags are read-only categorization labels. The Red color is used for negative status
            (FAILED, ERROR) — it powers the FAILED tag in the File card. Each color uses bg
            color-100 and text color-900 for accessible contrast.
          </span>
        </ControlGroup>
      </div>

      <div className="flex flex-col gap-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-8">
        <div className="grid grid-cols-[80px_repeat(2,1fr)] gap-x-6 gap-y-3 items-center">
          <span />
          {SIZES.map((s) => (
            <span
              key={s}
              className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold"
            >
              {s}
            </span>
          ))}
          {COLORS.map((color) => (
            <TagRow key={color} color={color} label={label} />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">Real-world examples</p>
        <div className="flex flex-wrap items-center gap-4 p-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          <span style={tagStyle("green", "sm")}>APPROVED</span>
          <span style={tagStyle("yellow", "sm")}>PENDING</span>
          <span style={tagStyle("red", "sm")}>FAILED</span>
          <span style={tagStyle("blue", "sm")}>NEW</span>
          <span style={tagStyle("gray", "sm")}>DRAFT</span>
          <span style={tagStyle("green", "md")}>Certified</span>
          <span style={tagStyle("yellow", "md")}>In review</span>
          <span style={tagStyle("red", "md")}>Expired</span>
        </div>
      </div>
    </div>
  );
}

function TagRow({ color, label }: { color: Color; label: string }) {
  return (
    <>
      <span className="text-xs font-medium text-[var(--color-text-secondary)] capitalize">
        {color}
      </span>
      {SIZES.map((s) => (
        <div key={s}>
          <span style={tagStyle(color, s)}>{label || "PLACEHOLDER"}</span>
        </div>
      ))}
    </>
  );
}

function ControlGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}
