"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  RiCheckDoubleLine,
  RiAlertLine,
  RiDeleteBin7Line,
  RiInformationLine,
  RiCloseLine,
  RiLinkedinFill,
  RiSendPlaneFill,
  RiLink,
  RiFileCopyLine,
} from "@remixicon/react";
import { Button, type ButtonIntent } from "@/components/ds/Button";

type Intent = "confirmation" | "success" | "warning" | "danger" | "info" | "share";

const INTENTS: Intent[] = [
  "confirmation",
  "success",
  "warning",
  "danger",
  "info",
  "share",
];

interface IntentConfig {
  label: string;
  title: string;
  description: string;
  helper?: string;
  leftButton?: string;
  rightButton: string;
  iconColor: string;
  iconGlow: string;
  primaryIntent: ButtonIntent;
  icon?: ReactNode;
}

const INTENT_CONFIG: Record<Intent, IntentConfig> = {
  confirmation: {
    label: "Confirmation",
    title: "Modal title",
    description:
      "Lorem ipsum dolor sit amet consectetur. Sed mollis odio eget risus. In odio neque imperdiet euismod.",
    helper: "Helper text",
    leftButton: "Cancel",
    rightButton: "Allow",
    iconColor: "",
    iconGlow: "",
    // Per Figma Default: both buttons are Outlined Secondary
    primaryIntent: "secondary",
  },
  success: {
    label: "Success",
    title: "Quote sent",
    description:
      "Your quote was successfully sent to the distributor. They will get back to you shortly.",
    rightButton: "OK",
    iconColor: "var(--color-green-600)",
    iconGlow: "0 4px 30px rgba(75, 225, 150, 1)",
    primaryIntent: "primary",
    icon: <RiCheckDoubleLine size={24} color="var(--color-on-green)" aria-hidden="true" />,
  },
  warning: {
    label: "Warning",
    title: "Unsaved changes",
    description:
      "If you leave this page, your unsaved changes will be lost. Continue anyway?",
    leftButton: "Cancel",
    rightButton: "Continue",
    iconColor: "var(--color-yellow-500)",
    iconGlow: "0 4px 30px rgba(255, 167, 0, 0.7)",
    primaryIntent: "warning",
    icon: <RiAlertLine size={24} color="var(--color-on-yellow)" aria-hidden="true" />,
  },
  danger: {
    label: "Danger",
    title: "Delete quote",
    description:
      "This action cannot be undone. The quote and all related documents will be removed.",
    leftButton: "Cancel",
    rightButton: "Delete",
    iconColor: "var(--color-red-600)",
    iconGlow: "0 4px 30px rgba(252, 0, 54, 0.5)",
    primaryIntent: "danger",
    icon: <RiDeleteBin7Line size={24} color="var(--color-on-red)" aria-hidden="true" />,
  },
  info: {
    label: "Info",
    title: "New feature",
    description:
      "Distributors can now react with comments directly on the quote PDF. Look for the speech bubble icon.",
    rightButton: "Got it",
    iconColor: "var(--color-info-500)",
    iconGlow: "0 4px 30px rgba(51, 187, 255, 0.6)",
    primaryIntent: "info",
    icon: <RiInformationLine size={24} color="var(--color-on-info)" aria-hidden="true" />,
  },
  share: {
    label: "Share",
    title: "Share this quote",
    description: "",
    rightButton: "Copy",
    iconColor: "",
    iconGlow: "",
    primaryIntent: "primary",
  },
};

export function ModalDemo() {
  const [intent, setIntent] = useState<Intent>("confirmation");
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <ControlGroup label="Intent">
          {INTENTS.map((i) => (
            <Chip key={i} active={intent === i} onClick={() => setIntent(i)}>
              {INTENT_CONFIG[i].label}
            </Chip>
          ))}
        </ControlGroup>
        <ControlGroup label="Tip">
          <span className="text-xs text-[var(--color-text-muted)] leading-snug">
            Pick an intent and click <em>Open modal</em>. Use the overlay click, the close button,
            or <kbd>Esc</kbd> to dismiss. The icon, primary button colour, and glow shadow change
            with the intent.
          </span>
        </ControlGroup>
      </div>

      <div className="flex items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-8 min-h-[120px]">
        <Button variant="filled" intent="primary" size="lg" onClick={() => setOpen(true)}>
          Open {INTENT_CONFIG[intent].label} modal
        </Button>
      </div>

      {open && (
        <ModalOverlay onClose={() => setOpen(false)}>
          {intent === "share" ? (
            <ShareModal
              onClose={() => setOpen(false)}
              copied={copied}
              onCopy={(t) => handleCopy(t)}
            />
          ) : (
            <StandardModal intent={intent} onClose={() => setOpen(false)} />
          )}
        </ModalOverlay>
      )}

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          All cases — inline preview
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4 sm:p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] overflow-x-auto">
          {INTENTS.map((i) => (
            <div key={i} className="flex flex-col items-start gap-2">
              <div style={{ transform: "scale(0.85)", transformOrigin: "top left" }}>
                {i === "share" ? (
                  <ShareModal
                    onClose={() => undefined}
                    copied={false}
                    onCopy={() => undefined}
                  />
                ) : (
                  <StandardModal intent={i} onClose={() => undefined} />
                )}
              </div>
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {INTENT_CONFIG[i].label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ModalOverlay({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div
      role="presentation"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0, 0, 0, 0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
        padding: 16,
      }}
    >
      <div onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        {children}
      </div>
    </div>
  );
}

function StandardModal({
  intent,
  onClose,
}: {
  intent: Exclude<Intent, "share">;
  onClose: () => void;
}) {
  const cfg = INTENT_CONFIG[intent];
  const showIcon = intent !== "confirmation";

  return (
    <div
      style={{
        width: 400,
        maxWidth: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 12,
        background: "var(--color-surface)",
        boxShadow: "10px 10px 30px rgba(0, 0, 0, 0.15)",
        overflow: "hidden",
        fontFamily: "var(--font-sans)",
      }}
    >
      {/* Header section */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 24,
          padding: "40px 32px 24px",
          background: "var(--color-surface)",
          border: "1px solid var(--color-gray-200)",
          borderBottom: 0,
          borderRadius: "12px 12px 0 0",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 24,
          }}
        >
          {showIcon && cfg.icon && (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 12,
                borderRadius: 16,
                background: cfg.iconColor,
                boxShadow: cfg.iconGlow,
                flexShrink: 0,
              }}
            >
              {cfg.icon}
            </span>
          )}
          <h2
            style={{
              flex: 1,
              fontFamily: "var(--font-sans)",
              fontSize: 24,
              fontWeight: 600,
              lineHeight: 1.2,
              color: "var(--color-gray-900)",
              margin: 0,
            }}
          >
            {cfg.title}
          </h2>
        </div>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 16,
            fontWeight: 400,
            lineHeight: 1.4,
            color: "var(--color-gray-700)",
            margin: 0,
          }}
        >
          {cfg.description}
        </p>
        {cfg.helper && (
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 12,
              fontWeight: 400,
              lineHeight: 1.2,
              color: "var(--color-secondary-600)",
            }}
          >
            {cfg.helper}
          </span>
        )}
      </div>

      {/* Footer section */}
      <div
        style={{
          display: "flex",
          justifyContent: cfg.leftButton ? "space-between" : "flex-end",
          alignItems: "center",
          padding: 12,
          background: "var(--color-background-2)",
          border: "1px solid var(--color-gray-200)",
          borderTop: 0,
          borderRadius: "0 0 12px 12px",
        }}
      >
        {cfg.leftButton && (
          <Button variant="outlined" intent="secondary" size="lg" onClick={onClose}>
            {cfg.leftButton}
          </Button>
        )}
        <Button
          variant={intent === "confirmation" ? "outlined" : "filled"}
          intent={cfg.primaryIntent}
          size="lg"
          onClick={onClose}
        >
          {cfg.rightButton}
        </Button>
      </div>
    </div>
  );
}

function ShareModal({
  onClose,
  copied,
  onCopy,
}: {
  onClose: () => void;
  copied: boolean;
  onCopy: (text: string) => void;
}) {
  const url = "www.greenspec.nl/hardware/GS0007";
  return (
    <div
      style={{
        width: 400,
        maxWidth: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 30,
        padding: "36px 32px 28px",
        borderRadius: 12,
        background: "var(--color-surface)",
        border: "1px solid var(--color-gray-200)",
        boxShadow: "10px 10px 30px rgba(0, 0, 0, 0.15)",
        fontFamily: "var(--font-sans)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 24,
            fontWeight: 600,
            color: "var(--color-gray-900)",
            margin: 0,
          }}
        >
          Share this quote
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            background: "transparent",
            border: 0,
            color: "var(--color-gray-400)",
            cursor: "pointer",
            padding: 0,
          }}
        >
          <RiCloseLine size={20} aria-hidden="true" />
        </button>
      </div>

      <div style={{ display: "flex", gap: 24 }}>
        <SocialButton
          bg="var(--color-blue-50)"
          color="var(--color-blue-600)"
          ariaLabel="Share on LinkedIn"
        >
          <RiLinkedinFill size={24} aria-hidden="true" />
        </SocialButton>
        <SocialButton
          bg="var(--color-gray-100)"
          color="var(--color-gray-700)"
          ariaLabel="Share via email"
        >
          <RiSendPlaneFill size={24} aria-hidden="true" />
        </SocialButton>
        <SocialButton
          bg="var(--color-gray-100)"
          color="var(--color-gray-700)"
          ariaLabel="Open in browser"
        >
          <RiLink size={24} aria-hidden="true" />
        </SocialButton>
      </div>

      <div
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: 12,
          borderRadius: 8,
          background: "var(--color-gray-50)",
          border: "1px solid var(--color-gray-200)",
        }}
      >
        <RiLink size={18} color="var(--color-gray-700)" aria-hidden="true" />
        <span
          style={{
            flex: 1,
            minWidth: 0,
            fontFamily: "var(--font-sans)",
            fontSize: 14,
            fontWeight: 400,
            color: "var(--color-gray-600)",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {url}
        </span>
        <button
          type="button"
          onClick={() => onCopy(url)}
          aria-label="Copy link"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 4,
            background: "transparent",
            border: 0,
            color: copied ? "var(--color-green-600)" : "var(--color-gray-700)",
            cursor: "pointer",
            transition: "color 150ms",
          }}
        >
          <RiFileCopyLine size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function SocialButton({
  bg,
  color,
  ariaLabel,
  children,
}: {
  bg: string;
  color: string;
  ariaLabel: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 64,
        height: 64,
        borderRadius: 16,
        background: bg,
        border: 0,
        color,
        cursor: "pointer",
        transition: "transform 150ms ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      {children}
    </button>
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
