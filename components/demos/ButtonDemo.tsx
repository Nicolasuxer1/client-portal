"use client";

import { useState } from "react";
import { RiArrowRightLine, RiAddLine } from "@remixicon/react";
import {
  Button,
  ButtonSizeStyles,
  type ButtonForcedState,
  type ButtonIntent,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ds/Button";

const VARIANTS: ButtonVariant[] = ["filled", "outlined", "ghost", "link"];
const INTENTS: ButtonIntent[] = ["primary", "secondary", "danger", "warning", "blue", "info"];
const SIZES: ButtonSize[] = ["sm", "md", "lg", "xl"];
const FORCED_STATES: ButtonForcedState[] = ["auto", "default", "hover", "press", "disabled"];

interface DemoButtonProps {
  variant: ButtonVariant;
  intent: ButtonIntent;
  size: ButtonSize;
  forcedState: ButtonForcedState;
  leadingIcon: boolean;
  trailingIcon: boolean;
  label?: string;
}

function DemoButton({
  variant,
  intent,
  size,
  forcedState,
  leadingIcon,
  trailingIcon,
  label = "Label",
}: DemoButtonProps) {
  const iconSize = ButtonSizeStyles[size].iconSize;
  return (
    <Button
      variant={variant}
      intent={intent}
      size={size}
      forceState={forcedState}
      leadingIcon={leadingIcon ? <RiAddLine size={iconSize} aria-hidden="true" /> : undefined}
      trailingIcon={
        trailingIcon ? <RiArrowRightLine size={iconSize} aria-hidden="true" /> : undefined
      }
    >
      {label}
    </Button>
  );
}

export function ButtonDemo() {
  const [variant, setVariant] = useState<ButtonVariant>("filled");
  const [intent, setIntent] = useState<ButtonIntent>("primary");
  const [size, setSize] = useState<ButtonSize>("md");
  const [forcedState, setForcedState] = useState<ButtonForcedState>("auto");
  const [leadingIcon, setLeadingIcon] = useState(false);
  const [trailingIcon, setTrailingIcon] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <ControlGroup label="Variant">
          {VARIANTS.map((v) => (
            <Chip key={v} active={variant === v} onClick={() => setVariant(v)}>
              {v}
            </Chip>
          ))}
        </ControlGroup>
        <ControlGroup label="Intent">
          {INTENTS.map((i) => (
            <Chip key={i} active={intent === i} onClick={() => setIntent(i)}>
              {i}
            </Chip>
          ))}
        </ControlGroup>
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
          <Chip active={leadingIcon} onClick={() => setLeadingIcon((x) => !x)}>
            Leading
          </Chip>
          <Chip active={trailingIcon} onClick={() => setTrailingIcon((x) => !x)}>
            Trailing
          </Chip>
        </ControlGroup>
        <ControlGroup label="Tip">
          <span className="text-xs text-[var(--color-text-muted)] leading-snug">
            With Force state set to <em>auto</em>, the button responds to real hover, press, and
            focus. Switch it to inspect a specific state.
          </span>
        </ControlGroup>
      </div>

      <div className="flex items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-12 min-h-[160px]">
        <DemoButton
          variant={variant}
          intent={intent}
          size={size}
          forcedState={forcedState}
          leadingIcon={leadingIcon}
          trailingIcon={trailingIcon}
        />
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          All intents — {variant} · {size} · {forcedState === "auto" ? "interactive" : forcedState}
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {INTENTS.map((i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <DemoButton
                variant={variant}
                intent={i}
                size={size}
                forcedState={forcedState}
                leadingIcon={leadingIcon}
                trailingIcon={trailingIcon}
              />
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {i}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          All sizes — {variant} · {intent} · {forcedState === "auto" ? "interactive" : forcedState}
        </p>
        <div className="flex flex-wrap items-center gap-5 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {SIZES.map((s) => (
            <div key={s} className="flex flex-col items-center gap-1.5">
              <DemoButton
                variant={variant}
                intent={intent}
                size={s}
                forcedState={forcedState}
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
