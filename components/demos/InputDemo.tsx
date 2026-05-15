"use client";

import { useState, type CSSProperties } from "react";
import { RiUser3Line, RiEyeOffLine } from "@remixicon/react";

type Size = "sm" | "md" | "lg";
type ForcedState = "auto" | "default" | "hover" | "focus" | "success" | "error" | "block";

const SIZES: Size[] = ["sm", "md", "lg"];
const FORCED_STATES: ForcedState[] = [
  "auto",
  "default",
  "hover",
  "focus",
  "success",
  "error",
  "block",
];

const SIZE_SPEC: Record<
  Size,
  {
    padding: string;
    gap: number;
    fontSize: number;
    iconSize: number;
    labelFontSize: number;
    helperFontSize: number;
    labelWeight: number;
  }
> = {
  sm: {
    padding: "8px",
    gap: 4,
    fontSize: 12,
    iconSize: 14,
    labelFontSize: 10,
    helperFontSize: 10,
    labelWeight: 500,
  },
  md: {
    padding: "12px",
    gap: 8,
    fontSize: 14,
    iconSize: 18,
    labelFontSize: 10,
    helperFontSize: 10,
    labelWeight: 500,
  },
  lg: {
    padding: "12px",
    gap: 8,
    fontSize: 16,
    iconSize: 20,
    labelFontSize: 12,
    helperFontSize: 12,
    labelWeight: 500,
  },
};

type RenderState =
  | "default"
  | "hover"
  | "focus"
  | "success"
  | "error"
  | "block";

function resolveState(
  forced: ForcedState,
  isHovered: boolean,
  isFocused: boolean
): RenderState {
  if (forced !== "auto") return forced as RenderState;
  if (isFocused) return "focus";
  if (isHovered) return "hover";
  return "default";
}

interface ContainerColors {
  background: string;
  border: string;
}

function containerColors(state: RenderState): ContainerColors {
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

function helperColor(state: RenderState): string {
  if (state === "error") return "var(--color-red-600)";
  if (state === "success") return "var(--color-green-700)";
  return "var(--color-gray-600)";
}

interface DemoInputProps {
  size: Size;
  forcedState: ForcedState;
  showLabel: boolean;
  showHelper: boolean;
  leadingIcon: boolean;
  trailingIcon: boolean;
  labelText?: string;
  placeholder?: string;
  helperText?: string;
  initialValue?: string;
  width?: number | string;
}

function DemoInput({
  size,
  forcedState,
  showLabel,
  showHelper,
  leadingIcon,
  trailingIcon,
  labelText = "Label",
  placeholder = "Enter text",
  helperText = "Must be at least 8 characters",
  initialValue = "",
  width = 250,
}: DemoInputProps) {
  const [value, setValue] = useState(initialValue);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const spec = SIZE_SPEC[size];
  const state = resolveState(forcedState, isHovered, isFocused);
  const isDisabled = state === "block";
  const colors = containerColors(state);

  // focus / success / error use a 2px border per Figma spec; box-sizing keeps
  // the outer footprint stable when transitioning between 1px and 2px.
  const borderWidth =
    state === "focus" || state === "success" || state === "error" ? 2 : 1;

  const containerStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: spec.gap,
    padding: spec.padding,
    background: colors.background,
    border: `${borderWidth}px solid ${colors.border}`,
    borderRadius: 8,
    boxSizing: "border-box",
    transitionProperty: "background-color, border-color, border-width",
    transitionDuration: "150ms",
    cursor: isDisabled ? "not-allowed" : "text",
  };

  const inputStyle: CSSProperties = {
    flex: 1,
    minWidth: 0,
    background: "transparent",
    border: 0,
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
    cursor: isDisabled ? "not-allowed" : "text",
  };

  const iconColor = isDisabled ? "var(--color-gray-500)" : "var(--color-gray-700)";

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
            fontWeight: spec.labelWeight,
            color: "var(--color-secondary-600)",
            lineHeight: 1.2,
          }}
        >
          {labelText}
        </label>
      )}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={containerStyle}
      >
        {leadingIcon && <RiUser3Line size={spec.iconSize} color={iconColor} aria-hidden="true" />}
        <input
          type="text"
          value={value}
          placeholder={placeholder}
          disabled={isDisabled}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={inputStyle}
        />
        {trailingIcon && (
          <RiEyeOffLine size={spec.iconSize} color={iconColor} aria-hidden="true" />
        )}
      </div>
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

export function InputDemo() {
  const [size, setSize] = useState<Size>("md");
  const [forcedState, setForcedState] = useState<ForcedState>("auto");
  const [showLabel, setShowLabel] = useState(true);
  const [showHelper, setShowHelper] = useState(false);
  const [leadingIcon, setLeadingIcon] = useState(false);
  const [trailingIcon, setTrailingIcon] = useState(false);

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
        <ControlGroup label="Icons">
          <Chip active={leadingIcon} onClick={() => setLeadingIcon((v) => !v)}>
            Leading
          </Chip>
          <Chip active={trailingIcon} onClick={() => setTrailingIcon((v) => !v)}>
            Trailing
          </Chip>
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
            With Force state on <em>auto</em>, hover the field for hover style and focus it (click
            or tab) to see the focus border in <code>green-600</code>.
          </span>
        </ControlGroup>
      </div>

      <div className="flex items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-12 min-h-[160px]">
        <DemoInput
          size={size}
          forcedState={forcedState}
          showLabel={showLabel}
          showHelper={showHelper}
          leadingIcon={leadingIcon}
          trailingIcon={trailingIcon}
        />
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          All states — {size}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {(["default", "hover", "focus", "success", "error", "block"] as const).map((s) => (
            <div key={s} className="flex flex-col items-start gap-1.5">
              <DemoInput
                size={size}
                forcedState={s}
                showLabel
                showHelper={s === "default"}
                leadingIcon={leadingIcon}
                trailingIcon={trailingIcon}
                initialValue={s === "error" ? "invalid" : s === "success" ? "valid@email.com" : ""}
                width="100%"
              />
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {s}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">All sizes</p>
        <div className="flex flex-col items-center gap-6 p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {SIZES.map((s) => (
            <div key={s} className="flex flex-col items-start gap-1.5">
              <DemoInput
                size={s}
                forcedState={forcedState}
                showLabel={showLabel}
                showHelper={showHelper}
                leadingIcon={leadingIcon}
                trailingIcon={trailingIcon}
              />
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {s}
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
