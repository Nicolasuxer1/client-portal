"use client";

import { useState, type CSSProperties } from "react";
import { RiCloseLine } from "@remixicon/react";

type Color = "black" | "red" | "green" | "yellow" | "blue" | "info";
type State = "default" | "hover" | "pressed";
type ForcedState = "auto" | State;

const COLORS: Color[] = ["black", "red", "green", "yellow", "blue", "info"];
const FORCED_STATES: ForcedState[] = ["auto", "default", "hover", "pressed"];

const PALETTE: Record<Color, string> = {
  black: "secondary",
  red: "red",
  green: "green",
  yellow: "yellow",
  blue: "blue",
  info: "info",
};

function chipStyle(color: Color, state: State): CSSProperties {
  const p = PALETTE[color];
  const base: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    height: 28,
    padding: state === "pressed" ? "4px 8px 4px 12px" : "4px 12px",
    border: `1px solid var(--color-${p}-300)`,
    borderRadius: 8,
    fontFamily: "var(--font-sans)",
    fontSize: 10,
    fontWeight: state === "pressed" && color === "yellow" ? 600 : 500,
    lineHeight: 1.2,
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: "150ms",
    boxSizing: "border-box",
  };

  // Black uses the Secondary palette with a different shade pattern.
  if (color === "black") {
    if (state === "default") {
      return { ...base, background: "transparent", color: "var(--color-secondary-600)" };
    }
    if (state === "hover") {
      return {
        ...base,
        background: "var(--color-secondary-50)",
        color: "var(--color-secondary-600)",
      };
    }
    return {
      ...base,
      background: "var(--color-secondary-100)",
      color: "var(--color-secondary-700)",
    };
  }

  if (state === "default") {
    return { ...base, background: "transparent", color: `var(--color-${p}-600)` };
  }
  if (state === "hover") {
    return { ...base, background: `var(--color-${p}-50)`, color: `var(--color-${p}-600)` };
  }
  return {
    ...base,
    background: `var(--color-${p}-100)`,
    color: `var(--color-${p}-700)`,
  };
}

export function ChipDemo() {
  const [selected, setSelected] = useState<Color[]>(["green"]);
  const [forcedState, setForcedState] = useState<ForcedState>("auto");

  const toggleSelection = (color: Color) => {
    setSelected((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <ControlGroup label="Force state">
          {FORCED_STATES.map((s) => (
            <ControlChip key={s} active={forcedState === s} onClick={() => setForcedState(s)}>
              {s}
            </ControlChip>
          ))}
        </ControlGroup>
        <ControlGroup label="Tip">
          <span className="text-xs text-[var(--color-text-muted)] leading-snug">
            Click a chip to toggle its <em>Pressed</em> state — selected chips show the close icon
            so users can deselect with one tap. Use <em>Force state</em> to inspect all chips in a
            specific state.
          </span>
        </ControlGroup>
      </div>

      <div className="flex flex-col gap-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-8">
        <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
          Interactive
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {COLORS.map((color) => (
            <InteractiveChip
              key={color}
              color={color}
              forcedState={forcedState}
              isSelected={selected.includes(color)}
              onToggle={() => toggleSelection(color)}
              onRemove={() => toggleSelection(color)}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          All states — full matrix
        </p>
        <div className="grid grid-cols-[80px_repeat(3,1fr)] gap-x-4 sm:gap-x-6 gap-y-3 p-4 sm:p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] items-center overflow-x-auto min-w-0">
          <span />
          {(["default", "hover", "pressed"] as const).map((s) => (
            <span
              key={s}
              className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold"
            >
              {s}
            </span>
          ))}
          {COLORS.map((color) => (
            <ChipRow key={color} color={color} />
          ))}
        </div>
      </div>
    </div>
  );
}

interface InteractiveChipProps {
  color: Color;
  forcedState: ForcedState;
  isSelected: boolean;
  onToggle: () => void;
  onRemove: () => void;
}

function InteractiveChip({
  color,
  forcedState,
  isSelected,
  onToggle,
  onRemove,
}: InteractiveChipProps) {
  const [isHovered, setIsHovered] = useState(false);

  const renderState: State =
    forcedState !== "auto"
      ? (forcedState as State)
      : isSelected
      ? "pressed"
      : isHovered
      ? "hover"
      : "default";

  return (
    <button
      type="button"
      onClick={onToggle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={chipStyle(color, renderState)}
    >
      <span style={{ textTransform: "capitalize" }}>{color}</span>
      {renderState === "pressed" && (
        <span
          role="button"
          aria-label="Remove"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          style={{ display: "inline-flex", cursor: "pointer" }}
        >
          <RiCloseLine size={14} aria-hidden="true" />
        </span>
      )}
    </button>
  );
}

function ChipRow({ color }: { color: Color }) {
  return (
    <>
      <span className="text-xs font-medium text-[var(--color-text-secondary)] capitalize">
        {color}
      </span>
      {(["default", "hover", "pressed"] as const).map((s) => (
        <div key={s}>
          <span style={chipStyle(color, s)}>
            <span style={{ textTransform: "capitalize" }}>Chip</span>
            {s === "pressed" && <RiCloseLine size={14} aria-hidden="true" />}
          </span>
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

function ControlChip({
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
