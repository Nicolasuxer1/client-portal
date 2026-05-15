"use client";

import {
  useState,
  useRef,
  useEffect,
  type ReactNode,
  type CSSProperties,
} from "react";

export type TooltipSide = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
  /** Text or node displayed inside the tooltip bubble. */
  content: ReactNode;
  /** Where the tooltip appears relative to the trigger. */
  side?: TooltipSide;
  /** Milliseconds before the tooltip appears after hover/focus. */
  delay?: number;
  /** Force-open for documentation / debugging. Real interaction is the default. */
  open?: boolean;
  /** Element that triggers the tooltip when hovered or focused. */
  children: ReactNode;
}

// Use the gray-900 / gray-50 tokens so the tooltip inverts cleanly in dark mode
// (gray-900 dark = #EDEDED light bg, gray-50 dark = #1A1A1A dark text).
const BG = "var(--color-gray-900)";
const TEXT = "var(--color-gray-50)";
const GAP = 6; // visible space between trigger and tooltip body

export function Tooltip({
  content,
  side = "top",
  delay = 200,
  open: controlledOpen,
  children,
}: TooltipProps) {
  const [hoverOpen, setHoverOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : hoverOpen;

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const show = () => {
    if (isControlled) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setHoverOpen(true), delay);
  };
  const hide = () => {
    if (isControlled) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    setHoverOpen(false);
  };

  return (
    <span
      style={{ position: "relative", display: "inline-flex" }}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      {open && (
        <span
          role="tooltip"
          style={{
            position: "absolute",
            ...positionStyle(side),
            display: "flex",
            ...directionFlex(side),
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
            zIndex: 50,
          }}
        >
          {(side === "bottom" || side === "right") && (
            <span style={arrowStyle(side)} aria-hidden="true" />
          )}
          <span style={bubbleStyle()}>{content}</span>
          {(side === "top" || side === "left") && (
            <span style={arrowStyle(side)} aria-hidden="true" />
          )}
        </span>
      )}
    </span>
  );
}

function positionStyle(side: TooltipSide): CSSProperties {
  switch (side) {
    case "top":
      return { bottom: "100%", left: "50%", transform: "translateX(-50%)", marginBottom: GAP };
    case "bottom":
      return { top: "100%", left: "50%", transform: "translateX(-50%)", marginTop: GAP };
    case "left":
      return { right: "100%", top: "50%", transform: "translateY(-50%)", marginRight: GAP };
    case "right":
      return { left: "100%", top: "50%", transform: "translateY(-50%)", marginLeft: GAP };
  }
}

function directionFlex(side: TooltipSide): CSSProperties {
  if (side === "top" || side === "bottom") return { flexDirection: "column" };
  return { flexDirection: "row" };
}

function bubbleStyle(): CSSProperties {
  return {
    background: BG,
    color: TEXT,
    padding: 8,
    borderRadius: 4,
    fontFamily: "var(--font-sans)",
    fontSize: 10,
    fontWeight: 400,
    lineHeight: 1.2,
    whiteSpace: "nowrap",
  };
}

function arrowStyle(side: TooltipSide): CSSProperties {
  // CSS triangle via borders. Matches Figma sizes: 12×8 vertical, 8×12 horizontal.
  const HALF_WIDE = 6; // half of 12px
  const SHORT = 8; // 8px short side
  const base: CSSProperties = {
    width: 0,
    height: 0,
    flexShrink: 0,
  };
  if (side === "top") {
    return {
      ...base,
      borderLeft: `${HALF_WIDE}px solid transparent`,
      borderRight: `${HALF_WIDE}px solid transparent`,
      borderTop: `${SHORT}px solid ${BG}`,
      marginTop: -1,
    };
  }
  if (side === "bottom") {
    return {
      ...base,
      borderLeft: `${HALF_WIDE}px solid transparent`,
      borderRight: `${HALF_WIDE}px solid transparent`,
      borderBottom: `${SHORT}px solid ${BG}`,
      marginBottom: -1,
    };
  }
  if (side === "left") {
    return {
      ...base,
      borderTop: `${HALF_WIDE}px solid transparent`,
      borderBottom: `${HALF_WIDE}px solid transparent`,
      borderLeft: `${SHORT}px solid ${BG}`,
      marginLeft: -1,
    };
  }
  // right
  return {
    ...base,
    borderTop: `${HALF_WIDE}px solid transparent`,
    borderBottom: `${HALF_WIDE}px solid transparent`,
    borderRight: `${SHORT}px solid ${BG}`,
    marginRight: -1,
  };
}
