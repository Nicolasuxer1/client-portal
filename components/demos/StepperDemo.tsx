"use client";

import { useState, type CSSProperties } from "react";
import {
  RiCheckboxCircleLine,
  RiErrorWarningLine,
} from "@remixicon/react";

type StepState = "default" | "focus" | "done" | "error";

interface Step {
  label: string;
  state: StepState;
}

const DEFAULT_LABELS = ["Account", "Project", "Products", "Quote", "Submit"];

export function StepperDemo() {
  const [count, setCount] = useState<number>(4);
  const [current, setCurrent] = useState<number>(3);
  const [errorAt, setErrorAt] = useState<number | null>(null);
  const [labels, setLabels] = useState<string[]>(DEFAULT_LABELS);

  const steps: Step[] = Array.from({ length: count }, (_, i) => {
    const idx = i + 1;
    let state: StepState = "default";
    if (errorAt === idx) state = "error";
    else if (idx < current) state = "done";
    else if (idx === current) state = "focus";
    return { label: labels[i] ?? `Step ${idx}`, state };
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <ControlGroup label="Number of steps">
          <div className="flex flex-wrap gap-1.5">
            {[2, 3, 4, 5].map((n) => (
              <Pill
                key={n}
                active={count === n}
                onClick={() => {
                  setCount(n);
                  if (current > n) setCurrent(n);
                  if (errorAt && errorAt > n) setErrorAt(null);
                }}
              >
                {n} Steps
              </Pill>
            ))}
          </div>
        </ControlGroup>
        <ControlGroup label="Current step">
          <div className="flex flex-wrap gap-1.5">
            {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
              <Pill
                key={n}
                active={current === n}
                onClick={() => setCurrent(n)}
              >
                {n}
              </Pill>
            ))}
          </div>
        </ControlGroup>
        <ControlGroup label="Force error at">
          <div className="flex flex-wrap gap-1.5">
            <Pill active={errorAt === null} onClick={() => setErrorAt(null)}>
              None
            </Pill>
            {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
              <Pill
                key={n}
                active={errorAt === n}
                onClick={() => setErrorAt(n)}
              >
                {n}
              </Pill>
            ))}
          </div>
        </ControlGroup>
      </div>

      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-4 py-6 sm:px-10 sm:py-12 overflow-x-auto">
        <Stepper
          steps={steps}
          onStepClick={(idx) => {
            setErrorAt(null);
            setCurrent(idx);
          }}
        />
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Step states — preview
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {(["default", "focus", "done", "error"] as const).map((state, i) => (
            <div key={state} className="flex flex-col items-center gap-2">
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {state}
              </span>
              <StepperItem index={i + 1} label={labelFor(state)} state={state} />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Edit labels
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
          {Array.from({ length: count }, (_, i) => (
            <input
              key={i}
              value={labels[i] ?? ""}
              onChange={(e) => {
                const next = [...labels];
                next[i] = e.target.value;
                setLabels(next);
              }}
              placeholder={`Step ${i + 1}`}
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 13,
                padding: "8px 10px",
                borderRadius: 8,
                border: "1px solid var(--color-border)",
                background: "var(--color-surface)",
                color: "var(--color-text-primary)",
                outline: "none",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function labelFor(state: StepState) {
  switch (state) {
    case "default": return "Pending";
    case "focus":   return "In progress";
    case "done":    return "Completed";
    case "error":   return "Failed";
  }
}

function Stepper({
  steps,
  onStepClick,
}: {
  steps: Step[];
  onStepClick: (index: number) => void;
}) {
  return (
    <ol
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "4px 12px",
        listStyle: "none",
        margin: 0,
      }}
    >
      {steps.map((step, i) => {
        const idx = i + 1;
        const prev = steps[i - 1];
        const dividerDone = prev?.state === "done" && step.state !== "error";
        return (
          <li
            key={idx}
            style={{ display: "flex", alignItems: "center", gap: 12 }}
          >
            {i > 0 && <Divider done={dividerDone} />}
            <StepperItem
              index={idx}
              label={step.label}
              state={step.state}
              onClick={() => onStepClick(idx)}
            />
          </li>
        );
      })}
    </ol>
  );
}

function StepperItem({
  index,
  label,
  state,
  onClick,
}: {
  index: number;
  label: string;
  state: StepState;
  onClick?: () => void;
}) {
  const labelColor: Record<StepState, string> = {
    default: "var(--color-secondary-600)",
    focus:   "var(--color-green-600)",
    done:    "var(--color-gray-600)",
    error:   "var(--color-gray-900)",
  };
  const labelWeight: Record<StepState, number> = {
    default: 400,
    focus:   500,
    done:    400,
    error:   500,
  };

  const labelStyle: CSSProperties = {
    fontFamily: "var(--font-sans)",
    fontSize: 14,
    fontWeight: labelWeight[state],
    lineHeight: 1.2,
    color: labelColor[state],
    whiteSpace: "nowrap",
  };

  const interactive = !!onClick;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!interactive}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        background: "transparent",
        border: 0,
        padding: 0,
        cursor: interactive ? "pointer" : "default",
      }}
      aria-current={state === "focus" ? "step" : undefined}
      aria-label={`Step ${index}: ${label}`}
    >
      <StepCircle index={index} state={state} />
      <span style={labelStyle}>{label}</span>
    </button>
  );
}

function StepCircle({ index, state }: { index: number; state: StepState }) {
  const base: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 32,
    height: 32,
    borderRadius: 9999,
    padding: 4,
    flexShrink: 0,
    boxSizing: "border-box",
    transitionProperty: "background-color, border-color, color",
    transitionDuration: "150ms",
  };

  if (state === "default") {
    return (
      <span
        style={{
          ...base,
          background: "transparent",
          border: "1px solid var(--color-gray-600)",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 16,
            fontWeight: 500,
            lineHeight: 1,
            color: "var(--color-secondary-600)",
          }}
        >
          {index}
        </span>
      </span>
    );
  }

  if (state === "focus") {
    return (
      <span
        style={{
          ...base,
          background: "var(--color-green-600)",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 16,
            fontWeight: 500,
            lineHeight: 1,
            color: "var(--color-on-green)",
          }}
        >
          {index}
        </span>
      </span>
    );
  }

  if (state === "done") {
    return (
      <span
        style={{
          ...base,
          background: "var(--color-green-600)",
          color: "var(--color-on-green)",
        }}
      >
        <RiCheckboxCircleLine size={18} aria-hidden="true" />
      </span>
    );
  }

  return (
    <span
      style={{
        ...base,
        background: "var(--color-red-600)",
        color: "var(--color-on-red)",
      }}
    >
      <RiErrorWarningLine size={18} aria-hidden="true" />
    </span>
  );
}

function Divider({ done }: { done: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{
        flex: "0 0 40px",
        height: 1,
        background: done ? "var(--color-green-600)" : "var(--color-gray-200)",
      }}
    />
  );
}

function ControlGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
        {label}
      </span>
      {children}
    </div>
  );
}

function Pill({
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
      style={{
        fontFamily: "var(--font-sans)",
        fontSize: 12,
        fontWeight: 500,
        padding: "4px 10px",
        borderRadius: 9999,
        border: `1px solid ${active ? "var(--color-green-600)" : "var(--color-border)"}`,
        background: active ? "var(--color-green-600)" : "var(--color-surface)",
        color: active ? "var(--color-on-green)" : "var(--color-text-secondary)",
        cursor: "pointer",
        transitionProperty: "background-color, border-color, color",
        transitionDuration: "120ms",
      }}
    >
      {children}
    </button>
  );
}
