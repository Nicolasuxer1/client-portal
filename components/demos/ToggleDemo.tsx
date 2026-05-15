"use client";

import { useState, type CSSProperties } from "react";

type Size = "sm" | "md" | "lg";
type ForcedInteraction = "auto" | "default" | "hover" | "disabled";

const SIZES: Size[] = ["sm", "md", "lg"];
const FORCED_INTERACTIONS: ForcedInteraction[] = ["auto", "default", "hover", "disabled"];

const SIZE_SPEC: Record<
  Size,
  { trackWidth: number; trackHeight: number; thumb: number; padding: number }
> = {
  sm: { trackWidth: 40, trackHeight: 22, thumb: 18, padding: 2 },
  md: { trackWidth: 44, trackHeight: 26, thumb: 22, padding: 2 },
  lg: { trackWidth: 50, trackHeight: 28, thumb: 24, padding: 2 },
};

type RenderInteraction = "default" | "hover" | "disabled";

function resolveInteraction(
  forced: ForcedInteraction,
  isHovered: boolean
): RenderInteraction {
  if (forced === "disabled") return "disabled";
  if (forced === "hover") return "hover";
  if (forced === "default") return "default";
  return isHovered ? "hover" : "default";
}

function trackColor(checked: boolean, interaction: RenderInteraction) {
  if (interaction === "disabled") {
    return checked ? "var(--color-green-200)" : "var(--color-secondary-100)";
  }
  if (interaction === "hover") {
    return checked ? "var(--color-green-700)" : "var(--color-secondary-300)";
  }
  // default
  return checked ? "var(--color-green-600)" : "var(--color-secondary-200)";
}

interface DemoToggleProps {
  size: Size;
  forcedInteraction: ForcedInteraction;
  initialChecked?: boolean;
  label?: string;
  showLabel?: boolean;
}

function DemoToggle({
  size,
  forcedInteraction,
  initialChecked = false,
  label = "Setting",
  showLabel = true,
}: DemoToggleProps) {
  const [checked, setChecked] = useState(initialChecked);
  const [isHovered, setIsHovered] = useState(false);

  const interaction = resolveInteraction(forcedInteraction, isHovered);
  const isDisabled = interaction === "disabled";
  const spec = SIZE_SPEC[size];

  const trackStyle: CSSProperties = {
    position: "relative",
    width: spec.trackWidth,
    height: spec.trackHeight,
    padding: spec.padding,
    background: trackColor(checked, interaction),
    borderRadius: 9999,
    border: 0,
    cursor: isDisabled ? "not-allowed" : "pointer",
    transitionProperty: "background-color",
    transitionDuration: "150ms",
    flexShrink: 0,
  };

  const travel = spec.trackWidth - spec.thumb - spec.padding * 2;

  const thumbStyle: CSSProperties = {
    position: "absolute",
    top: spec.padding,
    left: spec.padding,
    width: spec.thumb,
    height: spec.thumb,
    background: "#FFFFFF",
    borderRadius: "50%",
    transform: checked ? `translateX(${travel}px)` : "translateX(0px)",
    transitionProperty: "transform",
    transitionDuration: "150ms",
    transitionTimingFunction: "ease",
    pointerEvents: "none",
  };

  return (
    <label
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        cursor: isDisabled ? "not-allowed" : "pointer",
        userSelect: "none",
        fontFamily: "var(--font-sans)",
        fontSize: size === "sm" ? 12 : size === "md" ? 14 : 16,
        fontWeight: 400,
        lineHeight: 1.4,
        color: isDisabled ? "var(--color-gray-400)" : "var(--color-gray-700)",
      }}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={isDisabled}
        onClick={() => setChecked((v) => !v)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={trackStyle}
      >
        <span style={thumbStyle} />
      </button>
      {showLabel && <span>{label}</span>}
    </label>
  );
}

export function ToggleDemo() {
  const [size, setSize] = useState<Size>("md");
  const [forcedInteraction, setForcedInteraction] = useState<ForcedInteraction>("auto");
  const [showLabel, setShowLabel] = useState(true);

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
        <ControlGroup label="Force interaction">
          {FORCED_INTERACTIONS.map((s) => (
            <Chip
              key={s}
              active={forcedInteraction === s}
              onClick={() => setForcedInteraction(s)}
            >
              {s}
            </Chip>
          ))}
        </ControlGroup>
        <ControlGroup label="Label">
          <Chip active={showLabel} onClick={() => setShowLabel((v) => !v)}>
            {showLabel ? "Visible" : "Hidden"}
          </Chip>
        </ControlGroup>
        <ControlGroup label="Tip">
          <span className="text-xs text-[var(--color-text-muted)] leading-snug">
            Click the track to toggle. With Force interaction on <em>auto</em>, hover the track to
            see the darker color. Switch to <em>disabled</em> to inspect the read-only style.
          </span>
        </ControlGroup>
      </div>

      <div className="flex items-center justify-center gap-12 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-12 min-h-[160px]">
        <DemoToggle
          size={size}
          forcedInteraction={forcedInteraction}
          showLabel={showLabel}
          initialChecked={false}
          label="Notifications"
        />
        <DemoToggle
          size={size}
          forcedInteraction={forcedInteraction}
          showLabel={showLabel}
          initialChecked={true}
          label="Dark mode"
        />
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">All sizes</p>
        <div className="flex flex-wrap items-center gap-8 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {SIZES.map((s) => (
            <div key={s} className="flex flex-col items-start gap-2">
              <div className="flex items-center gap-4">
                <DemoToggle
                  size={s}
                  forcedInteraction={forcedInteraction}
                  initialChecked={false}
                  showLabel={false}
                />
                <DemoToggle
                  size={s}
                  forcedInteraction={forcedInteraction}
                  initialChecked={true}
                  showLabel={false}
                />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {s} — {SIZE_SPEC[s].trackWidth}×{SIZE_SPEC[s].trackHeight} · thumb {SIZE_SPEC[s].thumb}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">All interactions</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {(["default", "hover", "disabled"] as const).map((i) => (
            <div key={i} className="flex flex-col items-start gap-2">
              <div className="flex items-center gap-4">
                <DemoToggle
                  size={size}
                  forcedInteraction={i}
                  initialChecked={false}
                  showLabel={false}
                />
                <DemoToggle
                  size={size}
                  forcedInteraction={i}
                  initialChecked={true}
                  showLabel={false}
                />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {i}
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
