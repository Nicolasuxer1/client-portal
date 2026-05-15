"use client";

import { useState, type CSSProperties } from "react";

type Size = "sm" | "md" | "lg";
type ForcedState =
  | "auto"
  | "default"
  | "hover"
  | "focus"
  | "fill"
  | "success"
  | "error"
  | "block";
type RenderState =
  | "default"
  | "hover"
  | "focus"
  | "fill"
  | "success"
  | "error"
  | "block";

const SIZES: Size[] = ["sm", "md", "lg"];
const FORCED_STATES: ForcedState[] = [
  "auto",
  "default",
  "hover",
  "focus",
  "fill",
  "success",
  "error",
  "block",
];

const SIZE_SPEC: Record<
  Size,
  {
    padding: string;
    fontSize: number;
    labelFontSize: number;
    helperFontSize: number;
    minHeight: number;
  }
> = {
  sm: { padding: "8px", fontSize: 12, labelFontSize: 10, helperFontSize: 10, minHeight: 55 },
  md: { padding: "12px", fontSize: 14, labelFontSize: 10, helperFontSize: 10, minHeight: 65 },
  lg: { padding: "12px", fontSize: 16, labelFontSize: 12, helperFontSize: 12, minHeight: 71 },
};

function resolveState(
  forced: ForcedState,
  isHovered: boolean,
  isFocused: boolean,
  hasValue: boolean
): RenderState {
  if (forced !== "auto") return forced as RenderState;
  if (isFocused) return "focus";
  if (isHovered) return "hover";
  if (hasValue) return "fill";
  return "default";
}

function containerColors(state: RenderState) {
  switch (state) {
    case "hover":
      return { background: "var(--color-surface)", border: "var(--color-gray-600)" };
    case "focus":
      return { background: "var(--color-surface)", border: "var(--color-green-600)" };
    case "success":
      return { background: "var(--color-surface)", border: "var(--color-green-700)" };
    case "error":
      return { background: "var(--color-surface)", border: "var(--color-red-600)" };
    case "block":
      return { background: "var(--color-gray-50)", border: "var(--color-gray-200)" };
    default:
      return { background: "var(--color-surface)", border: "var(--color-gray-300)" };
  }
}

function helperColor(state: RenderState) {
  if (state === "error") return "var(--color-red-600)";
  if (state === "success") return "var(--color-green-700)";
  return "var(--color-gray-600)";
}

interface DemoTextareaProps {
  size: Size;
  forcedState: ForcedState;
  showLabel: boolean;
  showHelper: boolean;
  resize: "none" | "vertical" | "both";
  labelText?: string;
  placeholder?: string;
  helperText?: string;
  initialValue?: string;
  width?: number | string;
}

function DemoTextarea({
  size,
  forcedState,
  showLabel,
  showHelper,
  resize,
  labelText = "Label",
  placeholder = "Enter text",
  helperText = "Must be at least 8 characters",
  initialValue = "",
  width = 250,
}: DemoTextareaProps) {
  const [value, setValue] = useState(initialValue);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const spec = SIZE_SPEC[size];
  const state = resolveState(forcedState, isHovered, isFocused, value !== "");
  const isDisabled = state === "block";
  const colors = containerColors(state);
  const borderWidth =
    state === "focus" || state === "success" || state === "error" ? 2 : 1;

  // When border thickens 1px → 2px, adjust padding by -1px so the inner text
  // doesn't shift; this matches the visual stability of border-box.
  const padCompensate = borderWidth === 2 ? -1 : 0;
  const numericPadding = parseInt(spec.padding, 10);
  const adjPadding = numericPadding + padCompensate;

  const textareaStyle: CSSProperties = {
    width: "100%",
    minHeight: spec.minHeight,
    padding: `${adjPadding}px`,
    background: colors.background,
    border: `${borderWidth}px solid ${colors.border}`,
    borderRadius: 8,
    boxSizing: "border-box",
    outline: "none",
    fontFamily: "var(--font-sans)",
    fontSize: spec.fontSize,
    fontWeight: 400,
    lineHeight: 1.4,
    color: isDisabled
      ? "var(--color-gray-500)"
      : value
      ? state === "error"
        ? "var(--color-gray-900)"
        : "var(--color-gray-700)"
      : "var(--color-gray-700)",
    resize: isDisabled ? "none" : resize,
    cursor: isDisabled ? "not-allowed" : "text",
    transitionProperty: "background-color, border-color, border-width",
    transitionDuration: "150ms",
  };

  const helperLabel =
    state === "error"
      ? "Required field"
      : state === "success"
      ? "Looks good"
      : helperText;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
        width,
        fontFamily: "var(--font-sans)",
      }}
    >
      {showLabel && (
        <label
          style={{
            padding: "0 4px",
            fontSize: spec.labelFontSize,
            fontWeight: 500,
            color: "var(--color-secondary-600)",
            lineHeight: 1.2,
          }}
        >
          {labelText}
        </label>
      )}
      <textarea
        value={value}
        placeholder={placeholder}
        disabled={isDisabled}
        onChange={(e) => setValue(e.target.value)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        rows={3}
        style={textareaStyle}
      />
      {(showHelper || state === "error" || state === "success") && (
        <span
          style={{
            padding: "0 4px",
            fontSize: spec.helperFontSize,
            fontWeight: 400,
            lineHeight: 1.2,
            color: helperColor(state),
          }}
        >
          {helperLabel}
        </span>
      )}
    </div>
  );
}

export function TextareaDemo() {
  const [size, setSize] = useState<Size>("md");
  const [forcedState, setForcedState] = useState<ForcedState>("auto");
  const [showLabel, setShowLabel] = useState(true);
  const [showHelper, setShowHelper] = useState(false);
  const [resize, setResize] = useState<"none" | "vertical" | "both">("vertical");

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <ControlGroup label="Size">
          {SIZES.map((s) => (
            <Chip key={s} active={size === s} onClick={() => setSize(s)}>
              {s}
            </Chip>
          ))}
        </ControlGroup>
        <ControlGroup label="Force state">
          {FORCED_STATES.map((s) => (
            <Chip key={s} active={forcedState === s} onClick={() => setForcedState(s)}>
              {s}
            </Chip>
          ))}
        </ControlGroup>
        <ControlGroup label="Resize">
          {(["none", "vertical", "both"] as const).map((r) => (
            <Chip key={r} active={resize === r} onClick={() => setResize(r)}>
              {r}
            </Chip>
          ))}
        </ControlGroup>
        <ControlGroup label="Anatomy">
          <Chip active={showLabel} onClick={() => setShowLabel((v) => !v)}>
            Label
          </Chip>
          <Chip active={showHelper} onClick={() => setShowHelper((v) => !v)}>
            Helper text
          </Chip>
        </ControlGroup>
        <ControlGroup label="Tip">
          <span className="text-xs text-[var(--color-text-muted)] leading-snug">
            Drag the bottom-right corner of the textarea to resize. Hover and focus to see real
            state changes. Switch to <em>vertical</em> to constrain resize to height only.
          </span>
        </ControlGroup>
      </div>

      <div className="flex items-start justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-12 min-h-[260px]">
        <DemoTextarea
          size={size}
          forcedState={forcedState}
          showLabel={showLabel}
          showHelper={showHelper}
          resize={resize}
        />
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          All states — {size}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {(["default", "hover", "focus", "fill", "success", "error", "block"] as const).map(
            (s) => (
              <div key={s} className="flex flex-col items-start gap-1.5">
                <DemoTextarea
                  size={size}
                  forcedState={s}
                  showLabel
                  showHelper={s === "default"}
                  resize={resize}
                  initialValue={
                    s === "fill" || s === "success"
                      ? "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                      : s === "error"
                      ? "Too short"
                      : ""
                  }
                  width="100%"
                />
                <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                  {s}
                </span>
              </div>
            )
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">All sizes</p>
        <div className="flex flex-col items-center gap-6 p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {SIZES.map((s) => (
            <div key={s} className="flex flex-col items-start gap-1.5">
              <DemoTextarea
                size={s}
                forcedState={forcedState}
                showLabel={showLabel}
                showHelper={showHelper}
                resize={resize}
              />
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {s} — min-height {SIZE_SPEC[s].minHeight}px
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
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
