"use client";

import { useState, useRef, useEffect, type CSSProperties } from "react";
import {
  RiMapPin2Line,
  RiArrowDownSLine,
  RiCheckLine,
} from "@remixicon/react";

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
    gap: number;
    fontSize: number;
    iconSize: number;
    arrowSize: number;
    labelFontSize: number;
    helperFontSize: number;
  }
> = {
  sm: { padding: "8px", gap: 4, fontSize: 12, iconSize: 14, arrowSize: 14, labelFontSize: 10, helperFontSize: 10 },
  md: { padding: "12px", gap: 8, fontSize: 14, iconSize: 18, arrowSize: 16, labelFontSize: 10, helperFontSize: 10 },
  lg: { padding: "12px", gap: 8, fontSize: 16, iconSize: 20, arrowSize: 18, labelFontSize: 12, helperFontSize: 12 },
};

const OPTIONS = [
  { value: "amsterdam", label: "Amsterdam" },
  { value: "rotterdam", label: "Rotterdam" },
  { value: "utrecht", label: "Utrecht" },
  { value: "the-hague", label: "The Hague" },
  { value: "eindhoven", label: "Eindhoven" },
];

function resolveState(
  forced: ForcedState,
  isHovered: boolean,
  isOpen: boolean,
  hasValue: boolean
): RenderState {
  if (forced !== "auto") return forced as RenderState;
  if (isOpen) return "focus";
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
    case "fill":
      return { background: "var(--color-surface)", border: "var(--color-gray-200)" };
    case "success":
      return { background: "var(--color-surface)", border: "var(--color-green-700)" };
    case "error":
      return { background: "var(--color-surface)", border: "var(--color-red-500)" };
    case "block":
      return { background: "var(--color-gray-50)", border: "var(--color-gray-200)" };
    default:
      return { background: "var(--color-surface)", border: "var(--color-gray-300)" };
  }
}

function helperColor(state: RenderState) {
  if (state === "error") return "var(--color-red-500)";
  if (state === "success") return "var(--color-green-700)";
  return "var(--color-gray-600)";
}

interface DemoDropdownProps {
  size: Size;
  forcedState: ForcedState;
  showLabel: boolean;
  showHelper: boolean;
  showArrow: boolean;
  leadingIcon: boolean;
  labelText?: string;
  placeholder?: string;
  helperText?: string;
  initialValue?: string;
  width?: number | string;
}

function DemoDropdown({
  size,
  forcedState,
  showLabel,
  showHelper,
  showArrow,
  leadingIcon,
  labelText = "Label",
  placeholder = "Select",
  helperText = "Pick the city closest to the project site",
  initialValue,
  width = 250,
}: DemoDropdownProps) {
  const [value, setValue] = useState<string | undefined>(initialValue);
  const [isHovered, setIsHovered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function onDocClick(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const spec = SIZE_SPEC[size];
  const state = resolveState(forcedState, isHovered, isOpen, value !== undefined);
  const isDisabled = state === "block";
  const colors = containerColors(state);
  const borderWidth =
    state === "focus" || state === "success" || state === "error" ? 2 : 1;

  const triggerStyle: CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: spec.gap,
    padding: spec.padding,
    width: "100%",
    background: colors.background,
    border: `${borderWidth}px solid ${colors.border}`,
    borderRadius: 8,
    boxSizing: "border-box",
    transitionProperty: "background-color, border-color, border-width",
    transitionDuration: "150ms",
    cursor: isDisabled ? "not-allowed" : "pointer",
    textAlign: "left",
    fontFamily: "var(--font-sans)",
  };

  const valueColor = value
    ? isDisabled
      ? "var(--color-gray-500)"
      : "var(--color-gray-700)"
    : "var(--color-gray-500)";

  const iconColor = isDisabled ? "var(--color-gray-500)" : "var(--color-gray-700)";

  const helperLabel =
    state === "error"
      ? "Required field"
      : state === "success"
      ? "Looks good"
      : helperText;

  const selectedLabel = OPTIONS.find((o) => o.value === value)?.label;

  return (
    <div
      ref={rootRef}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
        width,
        fontFamily: "var(--font-sans)",
        position: "relative",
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
      <button
        type="button"
        disabled={isDisabled}
        onClick={() => setIsOpen((v) => !v)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        style={triggerStyle}
      >
        {leadingIcon && (
          <RiMapPin2Line size={spec.iconSize} color={iconColor} aria-hidden="true" />
        )}
        <span
          style={{
            flex: 1,
            minWidth: 0,
            fontSize: spec.fontSize,
            fontWeight: 400,
            lineHeight: 1.4,
            color: valueColor,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {selectedLabel ?? placeholder}
        </span>
        {showArrow && (
          <RiArrowDownSLine
            size={spec.arrowSize}
            color={iconColor}
            aria-hidden="true"
            style={{
              transition: "transform 150ms",
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
        )}
      </button>

      {isOpen && !isDisabled && (
        <ul
          role="listbox"
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            marginTop: 4,
            padding: 4,
            background: "var(--color-surface)",
            border: "1px solid var(--color-gray-200)",
            borderRadius: 8,
            boxShadow: "var(--shadow-elevated)",
            zIndex: 10,
            maxHeight: 220,
            overflowY: "auto",
            listStyle: "none",
            margin: "4px 0 0",
          }}
        >
          {OPTIONS.map((opt) => {
            const selected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    setValue(opt.value);
                    setIsOpen(false);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    padding: "8px 10px",
                    background: selected
                      ? "var(--color-green-50)"
                      : "transparent",
                    border: 0,
                    borderRadius: 6,
                    color: selected
                      ? "var(--color-green-700)"
                      : "var(--color-gray-700)",
                    fontFamily: "var(--font-sans)",
                    fontSize: spec.fontSize,
                    fontWeight: selected ? 500 : 400,
                    lineHeight: 1.4,
                    textAlign: "left",
                    cursor: "pointer",
                    transitionProperty: "background-color",
                    transitionDuration: "120ms",
                  }}
                  onMouseEnter={(e) => {
                    if (!selected)
                      e.currentTarget.style.background = "var(--color-gray-50)";
                  }}
                  onMouseLeave={(e) => {
                    if (!selected)
                      e.currentTarget.style.background = "transparent";
                  }}
                >
                  <span>{opt.label}</span>
                  {selected && (
                    <RiCheckLine size={14} aria-hidden="true" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}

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

export function DropdownDemo() {
  const [size, setSize] = useState<Size>("md");
  const [forcedState, setForcedState] = useState<ForcedState>("auto");
  const [showLabel, setShowLabel] = useState(true);
  const [showHelper, setShowHelper] = useState(false);
  const [showArrow, setShowArrow] = useState(true);
  const [leadingIcon, setLeadingIcon] = useState(false);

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
          <Chip active={showArrow} onClick={() => setShowArrow((v) => !v)}>
            Arrow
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
            Click the trigger to open the menu. Press <kbd>Esc</kbd> or click outside to close.
            Pick an option to see the <em>fill</em> state.
          </span>
        </ControlGroup>
      </div>

      <div className="flex items-start justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-12 min-h-[260px]">
        <DemoDropdown
          size={size}
          forcedState={forcedState}
          showLabel={showLabel}
          showHelper={showHelper}
          showArrow={showArrow}
          leadingIcon={leadingIcon}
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
                <DemoDropdown
                  size={size}
                  forcedState={s}
                  showLabel
                  showHelper={s === "default"}
                  showArrow
                  leadingIcon={leadingIcon}
                  initialValue={
                    s === "fill" || s === "success" ? "amsterdam" : undefined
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
              <DemoDropdown
                size={s}
                forcedState={forcedState}
                showLabel={showLabel}
                showHelper={showHelper}
                showArrow={showArrow}
                leadingIcon={leadingIcon}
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
