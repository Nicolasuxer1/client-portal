"use client";

import { useEffect, useState, type CSSProperties } from "react";
import {
  RiCheckboxCircleLine,
  RiCloseCircleLine,
  RiInformationLine,
  RiErrorWarningLine,
  RiCloseLine,
} from "@remixicon/react";

export type ToastIntent = "success" | "error" | "info" | "warning";
export type ToastSize = "lg" | "sm";

export interface ToastProps {
  intent: ToastIntent;
  size?: ToastSize;
  title?: string;
  description: string;
  onDismiss?: () => void;
}

const INTENT_TOKENS: Record<
  ToastIntent,
  { bg: string; border: string; icon: typeof RiCheckboxCircleLine }
> = {
  success: {
    bg: "var(--color-green-50)",
    border: "var(--color-green-700)",
    icon: RiCheckboxCircleLine,
  },
  error: {
    bg: "var(--color-red-50)",
    border: "var(--color-red-700)",
    icon: RiCloseCircleLine,
  },
  info: {
    bg: "var(--color-blue-50)",
    border: "var(--color-blue-700)",
    icon: RiInformationLine,
  },
  warning: {
    bg: "var(--color-yellow-50)",
    border: "var(--color-yellow-700)",
    icon: RiErrorWarningLine,
  },
};

export function Toast({
  intent,
  size = "lg",
  title,
  description,
  onDismiss,
}: ToastProps) {
  const tokens = INTENT_TOKENS[intent];
  const Icon = tokens.icon;
  const isLg = size === "lg";

  const containerStyle: CSSProperties = {
    display: "flex",
    alignItems: isLg ? "flex-start" : "center",
    gap: isLg ? 12 : 8,
    padding: isLg ? 20 : 12,
    borderRadius: 12,
    background: tokens.bg,
    border: `1px solid ${tokens.border}`,
    width: "100%",
    maxWidth: isLg ? 422 : 390,
    boxSizing: "border-box",
    fontFamily: "var(--font-sans)",
  };

  return (
    <div role="status" aria-live="polite" style={containerStyle}>
      <Icon
        size={24}
        aria-hidden="true"
        style={{ color: tokens.border, flexShrink: 0 }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          flex: 1,
          minWidth: 0,
        }}
      >
        {isLg && title && (
          <p
            style={{
              margin: 0,
              fontSize: 14,
              fontWeight: 600,
              lineHeight: 1.2,
              color: "var(--color-gray-900)",
            }}
          >
            {title}
          </p>
        )}
        <p
          style={{
            margin: 0,
            fontSize: isLg ? 12 : 14,
            fontWeight: 400,
            lineHeight: 1.4,
            color: isLg ? "var(--color-gray-700)" : "var(--color-gray-900)",
          }}
        >
          {description}
        </p>
      </div>
      <DismissButton onClick={onDismiss} />
    </div>
  );
}

function DismissButton({ onClick }: { onClick?: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      type="button"
      aria-label="Dismiss"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 24,
        height: 24,
        border: 0,
        background: "transparent",
        borderRadius: 6,
        color: hovered ? "var(--color-gray-900)" : "var(--color-gray-600)",
        cursor: "pointer",
        flexShrink: 0,
        transitionProperty: "color, background-color",
        transitionDuration: "120ms",
      }}
    >
      <RiCloseLine size={16} aria-hidden="true" />
    </button>
  );
}

// ----- Stack helper for live demos / app usage -----

export interface ToastItem extends ToastProps {
  id: string;
  duration?: number;
}

interface ToastStackProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
  position?: "top-right" | "bottom-right" | "top-center";
}

export function ToastStack({
  toasts,
  onDismiss,
  position = "top-right",
}: ToastStackProps) {
  const containerStyle: CSSProperties = {
    position: "absolute",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    zIndex: 50,
    pointerEvents: "none",
    width: "min(422px, calc(100% - 32px))",
    ...(position === "top-right" && { top: 16, right: 16 }),
    ...(position === "bottom-right" && { bottom: 16, right: 16 }),
    ...(position === "top-center" && {
      top: 16,
      left: "50%",
      transform: "translateX(-50%)",
    }),
  };

  return (
    <div style={containerStyle} aria-live="polite">
      {toasts.map((t) => (
        <AutoDismissWrapper
          key={t.id}
          duration={t.duration ?? 5000}
          onExpire={() => onDismiss(t.id)}
        >
          <div style={{ pointerEvents: "auto" }}>
            <Toast
              intent={t.intent}
              size={t.size}
              title={t.title}
              description={t.description}
              onDismiss={() => onDismiss(t.id)}
            />
          </div>
        </AutoDismissWrapper>
      ))}
    </div>
  );
}

function AutoDismissWrapper({
  duration,
  onExpire,
  children,
}: {
  duration: number;
  onExpire: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (duration <= 0) return;
    const t = setTimeout(onExpire, duration);
    return () => clearTimeout(t);
  }, [duration, onExpire]);
  return <>{children}</>;
}
