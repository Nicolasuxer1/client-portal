"use client";

import { useState, useRef, useEffect, type CSSProperties } from "react";
import { RiArrowDownSLine, RiCheckLine } from "@remixicon/react";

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
    arrowSize: number;
    labelFontSize: number;
    helperFontSize: number;
    flagWidth: number;
    flagHeight: number;
  }
> = {
  sm: {
    padding: "8px",
    gap: 4,
    fontSize: 12,
    arrowSize: 14,
    labelFontSize: 10,
    helperFontSize: 10,
    flagWidth: 14,
    flagHeight: 10,
  },
  md: {
    padding: "12px",
    gap: 8,
    fontSize: 14,
    arrowSize: 16,
    labelFontSize: 10,
    helperFontSize: 10,
    flagWidth: 18,
    flagHeight: 13,
  },
  lg: {
    padding: "12px",
    gap: 8,
    fontSize: 16,
    arrowSize: 18,
    labelFontSize: 12,
    helperFontSize: 12,
    flagWidth: 20,
    flagHeight: 14,
  },
};

type CountryCode = "NL" | "US" | "GB" | "DE" | "ES" | "FR";

const COUNTRIES: Record<
  CountryCode,
  { name: string; dial: string; render: (w: number, h: number) => React.ReactElement }
> = {
  NL: {
    name: "Netherlands",
    dial: "+31",
    render: (w, h) => (
      <svg width={w} height={h} viewBox="0 0 18 13" aria-hidden="true">
        <rect width="18" height="4.33" y="0" fill="#CA2B39" />
        <rect width="18" height="4.34" y="4.33" fill="#F5F5F5" />
        <rect width="18" height="4.33" y="8.67" fill="#2C56A2" />
      </svg>
    ),
  },
  US: {
    name: "United States",
    dial: "+1",
    render: (w, h) => (
      <svg width={w} height={h} viewBox="0 0 18 13" aria-hidden="true">
        <rect width="18" height="13" fill="#FFFFFF" />
        {[0, 2, 4, 6, 8, 10, 12].map((y) => (
          <rect key={y} y={y} width="18" height="1" fill="#B22234" />
        ))}
        <rect width="8" height="7" fill="#3C3B6E" />
      </svg>
    ),
  },
  GB: {
    name: "United Kingdom",
    dial: "+44",
    render: (w, h) => (
      <svg width={w} height={h} viewBox="0 0 18 13" aria-hidden="true">
        <rect width="18" height="13" fill="#012169" />
        <path d="M0 0 L18 13 M18 0 L0 13" stroke="#FFFFFF" strokeWidth="2" />
        <path d="M0 0 L18 13 M18 0 L0 13" stroke="#C8102E" strokeWidth="1" />
        <path d="M9 0 V13 M0 6.5 H18" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M9 0 V13 M0 6.5 H18" stroke="#C8102E" strokeWidth="2" />
      </svg>
    ),
  },
  DE: {
    name: "Germany",
    dial: "+49",
    render: (w, h) => (
      <svg width={w} height={h} viewBox="0 0 18 13" aria-hidden="true">
        <rect width="18" height="4.33" y="0" fill="#000000" />
        <rect width="18" height="4.34" y="4.33" fill="#DD0000" />
        <rect width="18" height="4.33" y="8.67" fill="#FFCE00" />
      </svg>
    ),
  },
  ES: {
    name: "Spain",
    dial: "+34",
    render: (w, h) => (
      <svg width={w} height={h} viewBox="0 0 18 13" aria-hidden="true">
        <rect width="18" height="3.25" y="0" fill="#AA151B" />
        <rect width="18" height="6.5" y="3.25" fill="#F1BF00" />
        <rect width="18" height="3.25" y="9.75" fill="#AA151B" />
      </svg>
    ),
  },
  FR: {
    name: "France",
    dial: "+33",
    render: (w, h) => (
      <svg width={w} height={h} viewBox="0 0 18 13" aria-hidden="true">
        <rect width="6" height="13" x="0" fill="#002654" />
        <rect width="6" height="13" x="6" fill="#FFFFFF" />
        <rect width="6" height="13" x="12" fill="#CE1126" />
      </svg>
    ),
  },
};

const COUNTRY_CODES: CountryCode[] = ["NL", "US", "GB", "DE", "ES", "FR"];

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

interface DemoPhoneInputProps {
  size: Size;
  forcedState: ForcedState;
  showLabel: boolean;
  showHelper: boolean;
  showCountrySelector: boolean;
  initialCountry?: CountryCode;
  initialValue?: string;
  width?: number | string;
}

function DemoPhoneInput({
  size,
  forcedState,
  showLabel,
  showHelper,
  showCountrySelector,
  initialCountry = "NL",
  initialValue = "",
  width = 250,
}: DemoPhoneInputProps) {
  const [country, setCountry] = useState<CountryCode>(initialCountry);
  const [value, setValue] = useState(initialValue);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isPickerOpen) return;
    function onDocClick(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setIsPickerOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setIsPickerOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [isPickerOpen]);

  const spec = SIZE_SPEC[size];
  const state = resolveState(forcedState, isHovered, isFocused, value !== "");
  const isDisabled = state === "block";
  const colors = containerColors(state);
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
      : state === "error" && value
      ? "var(--color-gray-900)"
      : "var(--color-gray-700)",
    cursor: isDisabled ? "not-allowed" : "text",
  };

  const arrowColor = isDisabled ? "var(--color-gray-500)" : "var(--color-gray-700)";
  const dialColor = isDisabled ? "var(--color-gray-500)" : "var(--color-gray-500)";
  const helperLabel =
    state === "error"
      ? "Required field"
      : state === "success"
      ? "Looks good"
      : "Must be at least 8 characters";

  const current = COUNTRIES[country];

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
          Phone number
        </label>
      )}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={containerStyle}
      >
        {showCountrySelector && (
          <button
            type="button"
            disabled={isDisabled}
            onClick={() => setIsPickerOpen((v) => !v)}
            aria-haspopup="listbox"
            aria-expanded={isPickerOpen}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              padding: 0,
              background: "transparent",
              border: 0,
              cursor: isDisabled ? "not-allowed" : "pointer",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                borderRadius: 2,
                overflow: "hidden",
                lineHeight: 0,
              }}
            >
              {current.render(spec.flagWidth, spec.flagHeight)}
            </span>
            <RiArrowDownSLine
              size={spec.arrowSize}
              color={arrowColor}
              aria-hidden="true"
              style={{
                transition: "transform 150ms",
                transform: isPickerOpen ? "rotate(180deg)" : "rotate(0deg)",
              }}
            />
          </button>
        )}
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: spec.fontSize,
            fontWeight: 400,
            lineHeight: 1.4,
            color: dialColor,
            whiteSpace: "nowrap",
          }}
        >
          ({current.dial})
        </span>
        <input
          type="tel"
          value={value}
          placeholder="(000) - 000 0000"
          disabled={isDisabled}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={inputStyle}
        />
      </div>

      {isPickerOpen && !isDisabled && showCountrySelector && (
        <ul
          role="listbox"
          style={{
            position: "absolute",
            top: showLabel ? `${spec.labelFontSize + 8}px` : 0,
            marginTop: 44,
            left: 0,
            right: 0,
            padding: 4,
            background: "var(--color-surface)",
            border: "1px solid var(--color-gray-200)",
            borderRadius: 8,
            boxShadow: "var(--shadow-elevated)",
            zIndex: 10,
            maxHeight: 220,
            overflowY: "auto",
            listStyle: "none",
          }}
        >
          {COUNTRY_CODES.map((code) => {
            const c = COUNTRIES[code];
            const selected = code === country;
            return (
              <li key={code} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    setCountry(code);
                    setIsPickerOpen(false);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    width: "100%",
                    padding: "8px 10px",
                    background: selected ? "var(--color-green-50)" : "transparent",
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
                  <span
                    style={{
                      display: "inline-flex",
                      borderRadius: 2,
                      overflow: "hidden",
                      lineHeight: 0,
                    }}
                  >
                    {c.render(spec.flagWidth, spec.flagHeight)}
                  </span>
                  <span style={{ flex: 1 }}>{c.name}</span>
                  <span style={{ color: "var(--color-gray-500)" }}>{c.dial}</span>
                  {selected && <RiCheckLine size={14} aria-hidden="true" />}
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

export function PhoneInputDemo() {
  const [size, setSize] = useState<Size>("md");
  const [forcedState, setForcedState] = useState<ForcedState>("auto");
  const [showLabel, setShowLabel] = useState(true);
  const [showHelper, setShowHelper] = useState(false);
  const [showCountrySelector, setShowCountrySelector] = useState(true);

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
        <ControlGroup label="Anatomy">
          <Chip active={showLabel} onClick={() => setShowLabel((v) => !v)}>
            Label
          </Chip>
          <Chip active={showHelper} onClick={() => setShowHelper((v) => !v)}>
            Helper text
          </Chip>
          <Chip
            active={showCountrySelector}
            onClick={() => setShowCountrySelector((v) => !v)}
          >
            Country selector
          </Chip>
        </ControlGroup>
        <ControlGroup label="Tip">
          <span className="text-xs text-[var(--color-text-muted)] leading-snug">
            Click the flag to open the country picker (6 countries). Focus the input and type to
            see the <em>fill</em> state.
          </span>
        </ControlGroup>
      </div>

      <div className="flex items-start justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-12 min-h-[260px]">
        <DemoPhoneInput
          size={size}
          forcedState={forcedState}
          showLabel={showLabel}
          showHelper={showHelper}
          showCountrySelector={showCountrySelector}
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
                <DemoPhoneInput
                  size={size}
                  forcedState={s}
                  showLabel
                  showHelper={s === "default"}
                  showCountrySelector
                  initialValue={
                    s === "fill" || s === "success"
                      ? "612 345 678"
                      : s === "error"
                      ? "123"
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
              <DemoPhoneInput
                size={s}
                forcedState={forcedState}
                showLabel={showLabel}
                showHelper={showHelper}
                showCountrySelector={showCountrySelector}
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
