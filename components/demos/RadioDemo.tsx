"use client";

import { useState } from "react";

type Size = "xs" | "sm" | "md";
type ForcedState = "auto" | "default" | "hover" | "disabled";

const SIZES: Size[] = ["xs", "sm", "md"];
const FORCED_STATES: ForcedState[] = ["auto", "default", "hover", "disabled"];

const SIZE_SPEC: Record<
  Size,
  { hit: number; circle: number; dot: number; labelSize: number }
> = {
  xs: { hit: 15, circle: 13, dot: 5, labelSize: 12 },
  sm: { hit: 20, circle: 16, dot: 6, labelSize: 14 },
  md: { hit: 24, circle: 20, dot: 8, labelSize: 16 },
};

type RenderState = "default" | "hover" | "disabled";

function resolveState(forced: ForcedState, isHovered: boolean): RenderState {
  if (forced === "disabled") return "disabled";
  if (forced === "hover") return "hover";
  if (forced === "default") return "default";
  return isHovered ? "hover" : "default";
}

function circleStyles(checked: boolean, state: RenderState) {
  if (state === "disabled") {
    return checked
      ? { background: "var(--color-green-300)", borderColor: "transparent" }
      : { background: "transparent", borderColor: "var(--color-secondary-300)" };
  }
  if (state === "hover") {
    return checked
      ? { background: "var(--color-green-700)", borderColor: "transparent" }
      : { background: "transparent", borderColor: "var(--color-secondary-800)" };
  }
  return checked
    ? { background: "var(--color-green-600)", borderColor: "transparent" }
    : { background: "transparent", borderColor: "var(--color-secondary-600)" };
}

function labelColor(checked: boolean, state: RenderState) {
  if (state === "disabled") return "var(--color-gray-400)";
  return checked ? "var(--color-gray-700)" : "var(--color-gray-600)";
}

interface DemoRadioProps {
  size: Size;
  forcedState: ForcedState;
  showLabel: boolean;
  checked: boolean;
  onClick: () => void;
  labelText?: string;
  name?: string;
}

function DemoRadio({
  size,
  forcedState,
  showLabel,
  checked,
  onClick,
  labelText = "Label",
  name,
}: DemoRadioProps) {
  const [isHovered, setIsHovered] = useState(false);
  const state = resolveState(forcedState, isHovered);
  const isDisabled = state === "disabled";
  const spec = SIZE_SPEC[size];
  const circle = circleStyles(checked, state);

  return (
    <label
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        cursor: isDisabled ? "not-allowed" : "pointer",
        userSelect: "none",
        color: labelColor(checked, state),
        fontFamily: "var(--font-sans)",
        fontSize: spec.labelSize,
        fontWeight: 400,
        lineHeight: 1.4,
      }}
    >
      <span
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: spec.hit,
          height: spec.hit,
        }}
      >
        <span
          style={{
            width: spec.circle,
            height: spec.circle,
            borderRadius: "50%",
            borderWidth: 1,
            borderStyle: "solid",
            transitionProperty: "background-color, border-color",
            transitionDuration: "150ms",
            ...circle,
          }}
        />
        {checked && (
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              width: spec.dot,
              height: spec.dot,
              borderRadius: "50%",
              background: "#FFFFFF",
            }}
          />
        )}
      </span>
      <input
        type="radio"
        name={name}
        checked={checked}
        disabled={isDisabled}
        onChange={onClick}
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          padding: 0,
          margin: -1,
          overflow: "hidden",
          clip: "rect(0,0,0,0)",
          border: 0,
        }}
      />
      {showLabel && <span>{labelText}</span>}
    </label>
  );
}

export function RadioDemo() {
  const [size, setSize] = useState<Size>("md");
  const [forcedState, setForcedState] = useState<ForcedState>("auto");
  const [showLabel, setShowLabel] = useState(true);
  const [selected, setSelected] = useState<"a" | "b" | "c">("b");
  const groupName = "demo-radio-primary";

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
        <ControlGroup label="Label">
          <Chip active={showLabel} onClick={() => setShowLabel((v) => !v)}>
            {showLabel ? "Visible" : "Hidden"}
          </Chip>
        </ControlGroup>
        <ControlGroup label="Tip">
          <span className="text-xs text-[var(--color-text-muted)] leading-snug">
            Radios share a group — selecting one clears the others. Click to switch selection.
          </span>
        </ControlGroup>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-10 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-12 min-h-[160px]">
        <DemoRadio
          size={size}
          forcedState={forcedState}
          showLabel={showLabel}
          checked={selected === "a"}
          onClick={() => setSelected("a")}
          labelText="Option A"
          name={groupName}
        />
        <DemoRadio
          size={size}
          forcedState={forcedState}
          showLabel={showLabel}
          checked={selected === "b"}
          onClick={() => setSelected("b")}
          labelText="Option B"
          name={groupName}
        />
        <DemoRadio
          size={size}
          forcedState={forcedState}
          showLabel={showLabel}
          checked={selected === "c"}
          onClick={() => setSelected("c")}
          labelText="Option C"
          name={groupName}
        />
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">All sizes</p>
        <div className="flex flex-wrap items-center gap-8 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {SIZES.map((s) => (
            <div key={s} className="flex flex-col items-start gap-2">
              <div className="flex items-center gap-4">
                <DemoRadio
                  size={s}
                  forcedState={forcedState}
                  showLabel={showLabel}
                  checked={false}
                  onClick={() => undefined}
                  labelText="Unselected"
                  name={`size-${s}`}
                />
                <DemoRadio
                  size={s}
                  forcedState={forcedState}
                  showLabel={showLabel}
                  checked={true}
                  onClick={() => undefined}
                  labelText="Selected"
                  name={`size-${s}`}
                />
              </div>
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
