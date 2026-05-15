"use client";

import {
  useEffect,
  useRef,
  useState,
  forwardRef,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { RiSearchLine, RiCommandLine } from "@remixicon/react";

export type SearchBarSize = "sm" | "md" | "lg";
export type SearchBarForcedState = "auto" | "default" | "hover" | "focus";

type RenderState = "default" | "hover" | "focus";

interface SizeTokens {
  height: number;
  paddingY: number;
  paddingX: number;
  gap: number;
  iconSize: number;
  fontSize: number;
}

const SIZE_TOKENS: Record<SearchBarSize, SizeTokens> = {
  sm: { height: 28, paddingY: 4, paddingX: 8, gap: 4, iconSize: 14, fontSize: 12 },
  md: { height: 36, paddingY: 8, paddingX: 12, gap: 4, iconSize: 16, fontSize: 14 },
  lg: { height: 44, paddingY: 8, paddingX: 12, gap: 4, iconSize: 20, fontSize: 16 },
};

function backgroundFor(_size: SearchBarSize, state: RenderState) {
  if (state === "hover") return "var(--color-gray-200)";
  if (state === "focus") return "var(--color-background-2)";
  return "var(--color-gray-50)";
}

function borderColorFor(state: RenderState) {
  if (state === "hover") return "var(--color-gray-300)";
  if (state === "focus") return "var(--color-gray-700)";
  return "var(--color-gray-200)";
}

function placeholderColorFor(state: RenderState) {
  return state === "hover" ? "var(--color-gray-700)" : "var(--color-gray-500)";
}

export interface SearchBarProps {
  size?: SearchBarSize;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  shortcut?: boolean;
  shortcutKey?: string;
  forceState?: SearchBarForcedState;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  function SearchBar(
    {
      size = "md",
      value,
      defaultValue,
      onChange,
      onSubmit,
      placeholder = "Search",
      shortcut = false,
      shortcutKey = "K",
      forceState = "auto",
      className,
      disabled = false,
      ariaLabel,
    },
    forwardedRef
  ) {
    const isControlled = value !== undefined;
    const [internalValue, setInternalValue] = useState(defaultValue ?? "");
    const inputValue = isControlled ? value! : internalValue;

    const [hover, setHover] = useState(false);
    const [focus, setFocus] = useState(false);

    const internalRef = useRef<HTMLInputElement | null>(null);
    const setRefs = (el: HTMLInputElement | null) => {
      internalRef.current = el;
      if (typeof forwardedRef === "function") forwardedRef(el);
      else if (forwardedRef) forwardedRef.current = el;
    };

    useEffect(() => {
      if (!shortcut) return;
      const handler = (e: globalThis.KeyboardEvent) => {
        const target = e.target as HTMLElement | null;
        if (
          target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.isContentEditable) &&
          target !== internalRef.current
        ) {
          return;
        }
        if (
          (e.metaKey || e.ctrlKey) &&
          e.key.toLowerCase() === shortcutKey.toLowerCase()
        ) {
          e.preventDefault();
          internalRef.current?.focus();
        }
      };
      document.addEventListener("keydown", handler);
      return () => document.removeEventListener("keydown", handler);
    }, [shortcut, shortcutKey]);

    const renderState: RenderState =
      forceState !== "auto"
        ? (forceState as RenderState)
        : focus
        ? "focus"
        : hover
        ? "hover"
        : "default";

    const tokens = SIZE_TOKENS[size];

    const containerStyle: CSSProperties = {
      display: "inline-flex",
      alignItems: "center",
      gap: tokens.gap,
      padding: `${tokens.paddingY}px ${tokens.paddingX}px`,
      height: tokens.height,
      borderRadius: 8,
      background: backgroundFor(size, renderState),
      border: `1px solid ${borderColorFor(renderState)}`,
      width: "100%",
      boxSizing: "border-box",
      cursor: disabled ? "not-allowed" : "text",
      opacity: disabled ? 0.6 : 1,
      transitionProperty: "background-color, border-color",
      transitionDuration: "120ms",
    };

    const inputStyle: CSSProperties = {
      flex: 1,
      minWidth: 0,
      border: 0,
      outline: "none",
      background: "transparent",
      fontFamily: "var(--font-sans)",
      fontSize: tokens.fontSize,
      fontWeight: 400,
      lineHeight: 1.4,
      color: "var(--color-gray-900)",
      padding: 0,
      caretColor: "var(--color-gray-900)",
    };

    const placeholderColor = placeholderColorFor(renderState);
    const handleChange = (next: string) => {
      if (!isControlled) setInternalValue(next);
      onChange?.(next);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") onSubmit?.(inputValue);
    };

    return (
      <div
        className={className}
        style={containerStyle}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onClick={() => internalRef.current?.focus()}
      >
        <style>{`
          .ds-search-bar::placeholder {
            color: ${placeholderColor};
            opacity: 1;
          }
        `}</style>
        <RiSearchLine
          size={tokens.iconSize}
          aria-hidden="true"
          style={{ color: "var(--color-gray-700)", flexShrink: 0 }}
        />
        <input
          ref={setRefs}
          type="search"
          className="ds-search-bar"
          value={inputValue}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label={ariaLabel ?? placeholder}
          disabled={disabled}
          style={inputStyle}
        />
        {shortcut && !inputValue && (
          <Shortcut letter={shortcutKey} size={size} />
        )}
      </div>
    );
  }
);

function Shortcut({
  letter,
  size,
}: {
  letter: string;
  size: SearchBarSize;
}) {
  const iconSize = size === "sm" ? 10 : 12;
  return (
    <kbd
      aria-hidden="true"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 2,
        padding: "2px 4px",
        borderRadius: 4,
        background: "var(--color-gray-200)",
        color: "var(--color-gray-700)",
        fontFamily: "var(--font-sans)",
        fontSize: size === "sm" ? 11 : 12,
        fontWeight: 500,
        lineHeight: 1,
        flexShrink: 0,
      }}
    >
      <RiCommandLine size={iconSize} aria-hidden="true" />
      {letter.toUpperCase()}
    </kbd>
  );
}
