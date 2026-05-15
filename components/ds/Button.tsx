"use client";

import { useState, type CSSProperties, type ReactNode, forwardRef } from "react";

export type ButtonVariant = "filled" | "outlined" | "ghost" | "link";
export type ButtonIntent =
  | "primary"
  | "secondary"
  | "danger"
  | "warning"
  | "blue"
  | "info";
export type ButtonSize = "sm" | "md" | "lg" | "xl";
export type ButtonForcedState =
  | "auto"
  | "default"
  | "hover"
  | "press"
  | "disabled";

type RenderState = "default" | "hover" | "press" | "disabled";

const PALETTE: Record<ButtonIntent, string> = {
  primary: "green",
  secondary: "secondary",
  danger: "red",
  warning: "yellow",
  blue: "blue",
  info: "info",
};

const SIZE_STYLES: Record<
  ButtonSize,
  { padding: string; fontSize: string; gap: string; iconSize: number; height?: string }
> = {
  sm: { padding: "0 8px", fontSize: "10px", gap: "4px", iconSize: 12, height: "28px" },
  md: { padding: "8px", fontSize: "12px", gap: "4px", iconSize: 14 },
  lg: { padding: "12px", fontSize: "14px", gap: "8px", iconSize: 16 },
  xl: { padding: "16px 12px", fontSize: "16px", gap: "12px", iconSize: 20 },
};

function buildStyle(
  variant: ButtonVariant,
  intent: ButtonIntent,
  size: ButtonSize,
  state: RenderState
): CSSProperties {
  const p = PALETTE[intent];
  const sz = SIZE_STYLES[size];
  const borderRadius = size === "sm" ? 8 : variant === "link" ? 4 : 8;
  const base: CSSProperties = {
    fontFamily: "var(--font-sans)",
    fontWeight: 500,
    lineHeight: 1.2,
    borderRadius,
    padding: sz.padding,
    fontSize: sz.fontSize,
    gap: sz.gap,
    boxSizing: "border-box",
    height: sz.height,
    transitionProperty: "background-color, color, border-color",
    transitionDuration: "150ms",
    cursor: state === "disabled" ? "not-allowed" : "pointer",
    border: variant === "outlined" ? "1px solid transparent" : "none",
    textDecoration: variant === "link" && state === "hover" ? "underline" : "none",
  };

  if (variant === "filled") {
    const fillByState = { default: "600", hover: "700", press: "800", disabled: "100" } as const;
    if (state === "disabled") {
      return { ...base, background: `var(--color-${p}-100)`, color: `var(--color-${p}-300)` };
    }
    // Use --color-on-{palette} so the text flips when the bg becomes light
    // in dark mode (e.g. green-600 dark = #4BE196 needs dark text).
    return {
      ...base,
      background: `var(--color-${p}-${fillByState[state]})`,
      color: `var(--color-on-${p})`,
    };
  }

  if (variant === "outlined") {
    if (state === "disabled") {
      return {
        ...base,
        background: "transparent",
        borderColor: `var(--color-${p}-200)`,
        color: `var(--color-${p}-200)`,
      };
    }
    if (state === "press") {
      return {
        ...base,
        background: `var(--color-${p}-100)`,
        borderColor: `var(--color-${p}-800)`,
        color: `var(--color-${p}-800)`,
      };
    }
    if (state === "hover") {
      const bgShade = intent === "secondary" ? "100" : "50";
      const lineShade = intent === "secondary" ? "300" : "700";
      const textShade = intent === "secondary" ? "800" : "700";
      return {
        ...base,
        background: `var(--color-${p}-${bgShade})`,
        borderColor: `var(--color-${p}-${lineShade})`,
        color: `var(--color-${p}-${textShade})`,
      };
    }
    return {
      ...base,
      background: "transparent",
      borderColor: `var(--color-${p}-600)`,
      color: `var(--color-${p}-600)`,
    };
  }

  if (variant === "ghost") {
    if (state === "disabled") {
      return { ...base, background: "transparent", color: `var(--color-${p}-300)` };
    }
    if (state === "press") {
      return { ...base, background: `var(--color-${p}-100)`, color: `var(--color-${p}-800)` };
    }
    if (state === "hover") {
      const bgShade = intent === "secondary" ? "100" : "50";
      const textShade = intent === "secondary" ? "800" : "700";
      return {
        ...base,
        background: `var(--color-${p}-${bgShade})`,
        color: `var(--color-${p}-${textShade})`,
      };
    }
    return { ...base, background: "transparent", color: `var(--color-${p}-600)` };
  }

  // link
  if (state === "disabled") {
    return { ...base, background: "transparent", color: `var(--color-${p}-300)` };
  }
  if (state === "press") {
    return {
      ...base,
      background: "transparent",
      color: `var(--color-${p}-800)`,
      textDecoration: "underline",
    };
  }
  if (state === "hover") {
    return {
      ...base,
      background: "transparent",
      color: `var(--color-${p}-700)`,
      textDecoration: "underline",
    };
  }
  return { ...base, background: "transparent", color: `var(--color-${p}-600)` };
}

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  variant?: ButtonVariant;
  intent?: ButtonIntent;
  size?: ButtonSize;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  /** Documentation-only override. Production callers leave this as "auto". */
  forceState?: ButtonForcedState;
  /** Use type="submit" for forms; defaults to "button" so the button never submits accidentally. */
  type?: "button" | "submit" | "reset";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "filled",
    intent = "primary",
    size = "md",
    forceState = "auto",
    leadingIcon,
    trailingIcon,
    children,
    disabled,
    type = "button",
    style,
    onMouseEnter,
    onMouseLeave,
    onMouseDown,
    onMouseUp,
    onBlur,
    ...rest
  },
  ref
) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const renderState: RenderState =
    forceState !== "auto"
      ? (forceState as RenderState)
      : disabled
      ? "disabled"
      : isPressed
      ? "press"
      : isHovered
      ? "hover"
      : "default";

  const computedStyle = buildStyle(variant, intent, size, renderState);

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || renderState === "disabled"}
      style={{ ...computedStyle, ...style }}
      className="inline-flex items-center justify-center select-none"
      onMouseEnter={(e) => {
        setIsHovered(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setIsHovered(false);
        setIsPressed(false);
        onMouseLeave?.(e);
      }}
      onMouseDown={(e) => {
        setIsPressed(true);
        onMouseDown?.(e);
      }}
      onMouseUp={(e) => {
        setIsPressed(false);
        onMouseUp?.(e);
      }}
      onBlur={(e) => {
        setIsHovered(false);
        setIsPressed(false);
        onBlur?.(e);
      }}
      {...rest}
    >
      {leadingIcon}
      <span>{children}</span>
      {trailingIcon}
    </button>
  );
});

export { SIZE_STYLES as ButtonSizeStyles };
