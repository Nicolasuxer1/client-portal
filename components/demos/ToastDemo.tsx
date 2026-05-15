"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ds/Button";
import {
  Toast,
  ToastStack,
  type ToastIntent,
  type ToastSize,
  type ToastItem,
} from "@/components/ds/Toast";

const INTENT_PRESETS: Record<
  ToastIntent,
  { title: string; description: string; shortDescription: string }
> = {
  success: {
    title: "Quote sent",
    description: "Atrium Group will receive your quote within 5 minutes.",
    shortDescription: "Quote sent successfully.",
  },
  error: {
    title: "Upload failed",
    description: "The certificate file exceeds the 10MB limit. Compress it and try again.",
    shortDescription: "Upload failed. Try again.",
  },
  info: {
    title: "New order received",
    description: "Order #4521 from Lakeshore is ready for review.",
    shortDescription: "Order #4521 received.",
  },
  warning: {
    title: "Certificate expires soon",
    description: "Your ISO certificate expires on 2026-06-01. Upload a renewed copy.",
    shortDescription: "Certificate expires in 18 days.",
  },
};

const INTENT_OPTIONS: ToastIntent[] = ["success", "error", "info", "warning"];
const SIZE_OPTIONS: ToastSize[] = ["lg", "sm"];

export function ToastDemo() {
  const [pickerIntent, setPickerIntent] = useState<ToastIntent>("success");
  const [pickerSize, setPickerSize] = useState<ToastSize>("lg");
  const [autoDismiss, setAutoDismiss] = useState(true);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const push = useCallback(
    (intent: ToastIntent, size: ToastSize) => {
      const preset = INTENT_PRESETS[intent];
      const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [
        {
          id,
          intent,
          size,
          title: size === "lg" ? preset.title : undefined,
          description: size === "lg" ? preset.description : preset.shortDescription,
          duration: autoDismiss ? 5000 : 0,
        },
        ...prev,
      ].slice(0, 4));
    },
    [autoDismiss]
  );

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <ControlGroup label="Intent">
          <div className="flex flex-wrap gap-1.5">
            {INTENT_OPTIONS.map((i) => (
              <Pill key={i} active={pickerIntent === i} onClick={() => setPickerIntent(i)}>
                {i}
              </Pill>
            ))}
          </div>
        </ControlGroup>
        <ControlGroup label="Size">
          <div className="flex flex-wrap gap-1.5">
            {SIZE_OPTIONS.map((s) => (
              <Pill key={s} active={pickerSize === s} onClick={() => setPickerSize(s)}>
                {s}
              </Pill>
            ))}
          </div>
        </ControlGroup>
        <ControlGroup label="Auto-dismiss (5s)">
          <div className="flex flex-wrap gap-1.5">
            <Pill active={autoDismiss} onClick={() => setAutoDismiss(true)}>
              On
            </Pill>
            <Pill active={!autoDismiss} onClick={() => setAutoDismiss(false)}>
              Off
            </Pill>
          </div>
        </ControlGroup>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Live preview — push to the stack
        </p>
        <div
          className="relative rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 overflow-hidden"
          style={{ minHeight: 320 }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="filled"
              intent={
                pickerIntent === "info"
                  ? "info"
                  : pickerIntent === "warning"
                  ? "warning"
                  : pickerIntent === "error"
                  ? "danger"
                  : "primary"
              }
              size="md"
              onClick={() => push(pickerIntent, pickerSize)}
            >
              Push {pickerIntent} {pickerSize}
            </Button>
            <Button
              variant="ghost"
              intent="secondary"
              size="md"
              onClick={() => setToasts([])}
              disabled={toasts.length === 0}
            >
              Clear all
            </Button>
            <span className="text-xs text-[var(--color-text-muted)]">
              {toasts.length === 0
                ? "Stack is empty"
                : `${toasts.length} active${toasts.length >= 4 ? " (max)" : ""}`}
            </span>
          </div>

          <ToastStack toasts={toasts} onDismiss={dismiss} position="top-right" />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          All variants — static catalog
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {INTENT_OPTIONS.map((intent) =>
            SIZE_OPTIONS.map((size) => (
              <div key={`${intent}-${size}`} className="flex flex-col gap-2">
                <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                  {intent} · {size}
                </span>
                <Toast
                  intent={intent}
                  size={size}
                  title={size === "lg" ? INTENT_PRESETS[intent].title : undefined}
                  description={
                    size === "lg"
                      ? INTENT_PRESETS[intent].description
                      : INTENT_PRESETS[intent].shortDescription
                  }
                />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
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
        textTransform: "capitalize",
        transitionProperty: "background-color, border-color, color",
        transitionDuration: "120ms",
      }}
    >
      {children}
    </button>
  );
}
