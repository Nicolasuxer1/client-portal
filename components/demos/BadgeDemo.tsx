"use client";

import { useState, type CSSProperties } from "react";
import { RiMailLine, RiNotification3Line, RiHeart3Line } from "@remixicon/react";

type Size = "xs" | "sm" | "md";
type Color = "gray" | "green" | "red" | "yellow" | "blue";
type Type = "fill" | "outlined";

const SIZES: Size[] = ["xs", "sm", "md"];
const COLORS: Color[] = ["gray", "green", "red", "yellow", "blue"];
const TYPES: Type[] = ["fill", "outlined"];

const PALETTE: Record<Color, string> = {
  gray: "secondary",
  green: "green",
  red: "red",
  yellow: "yellow",
  blue: "blue",
};

const SIZE_SPEC: Record<
  Size,
  { box: number; fontSize: number; padding: number }
> = {
  xs: { box: 6, fontSize: 0, padding: 0 },
  sm: { box: 14, fontSize: 8, padding: 4 },
  md: { box: 18, fontSize: 10, padding: 4 },
};

function badgeStyle(color: Color, size: Size, type: Type): CSSProperties {
  const p = PALETTE[color];
  const spec = SIZE_SPEC[size];
  const base: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: spec.box,
    height: spec.box,
    minWidth: spec.box,
    padding: spec.padding,
    borderRadius: 9999,
    fontFamily: "var(--font-sans)",
    fontSize: spec.fontSize,
    fontWeight: 500,
    lineHeight: 1.2,
    flexShrink: 0,
    boxSizing: "border-box",
  };
  if (type === "fill") {
    return {
      ...base,
      background: color === "gray" ? "var(--color-secondary-800)" : `var(--color-${p}-600)`,
      color: color === "gray" ? "var(--color-secondary-50)" : `var(--color-${p}-50)`,
      border: size === "xs" ? "none" : "2px solid #FFFFFF",
    };
  }
  return {
    ...base,
    background:
      color === "gray" ? "var(--color-secondary-200)" : `var(--color-${p}-100)`,
    color: color === "gray" ? "var(--color-secondary-600)" : `var(--color-${p}-800)`,
  };
}

export function BadgeDemo() {
  const [showOnIcon, setShowOnIcon] = useState(true);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <ControlGroup label="Showcase">
          <Chip active={showOnIcon} onClick={() => setShowOnIcon((v) => !v)}>
            {showOnIcon ? "On icon buttons" : "Standalone"}
          </Chip>
        </ControlGroup>
        <ControlGroup label="Tip">
          <span className="text-xs text-[var(--color-text-muted)] leading-snug">
            Badges anchor at the top-right of the icon they describe. The 2px white halo on Fill
            badges is what lifts them off the icon underneath — toggle <em>Showcase</em> to switch
            between the two layouts.
          </span>
        </ControlGroup>
      </div>

      <div className="flex flex-col gap-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-8">
        {TYPES.map((type) => (
          <div key={type} className="flex flex-col gap-3">
            <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
              {type}
            </span>
            <div className="grid grid-cols-[80px_repeat(3,1fr)] gap-x-4 gap-y-3 items-center">
              <span />
              {SIZES.map((s) => (
                <span
                  key={s}
                  className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]"
                >
                  {s}
                </span>
              ))}
              {COLORS.map((c) => (
                <RowSegment
                  key={`${type}-${c}`}
                  color={c}
                  type={type}
                  showOnIcon={showOnIcon}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          On Icon Buttons (typical usage)
        </p>
        <div className="flex items-center gap-6 p-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {[
            { label: "Mail", icon: <RiMailLine size={22} />, color: "red" as Color, count: 4 },
            { label: "Notifications", icon: <RiNotification3Line size={22} />, color: "yellow" as Color, count: 12 },
            { label: "Wish list", icon: <RiHeart3Line size={22} />, color: "red" as Color, count: undefined },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-2">
              <span style={{ position: "relative", display: "inline-flex" }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 40,
                    height: 40,
                    borderRadius: 8,
                    background: "var(--color-gray-100)",
                    color: "var(--color-gray-700)",
                  }}
                >
                  {item.icon}
                </span>
                <span
                  style={{
                    position: "absolute",
                    top: -3,
                    right: -3,
                    ...badgeStyle(item.color, item.count === undefined ? "xs" : "sm", "fill"),
                  }}
                >
                  {item.count !== undefined ? item.count : null}
                </span>
              </span>
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RowSegment({
  color,
  type,
  showOnIcon,
}: {
  color: Color;
  type: Type;
  showOnIcon: boolean;
}) {
  return (
    <>
      <span
        className="text-xs font-medium text-[var(--color-text-secondary)]"
        style={{ gridColumn: "1 / 2" }}
      >
        {color}
      </span>
      {SIZES.map((s) => (
        <div key={s} className="flex items-center">
          {showOnIcon ? (
            <span style={{ position: "relative", display: "inline-flex" }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: "var(--color-gray-100)",
                  color: "var(--color-gray-700)",
                }}
              >
                <RiNotification3Line size={18} />
              </span>
              <span
                style={{
                  position: "absolute",
                  top: -2,
                  right: -2,
                  ...badgeStyle(color, s, type),
                }}
              >
                {s === "xs" ? null : 4}
              </span>
            </span>
          ) : (
            <span style={badgeStyle(color, s, type)}>{s === "xs" ? null : 4}</span>
          )}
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

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
        active
          ? "bg-[var(--color-brand-primary)] text-white"
          : "bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
      }`}
    >
      {children}
    </button>
  );
}
