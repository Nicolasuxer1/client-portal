"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import {
  RiCloseLine,
  RiPencilLine,
  RiMore2Line,
  RiAddLine,
  RiAlertLine,
  RiMailLine,
} from "@remixicon/react";
import { Button } from "@/components/ds/Button";

type Variant = "active" | "pending";

const VARIANTS: Variant[] = ["active", "pending"];

const VARIANT_LABELS: Record<Variant, string> = {
  active: "Active",
  pending: "Pending",
};

interface Member {
  id: string;
  name: string;
  email: string;
  role: string;
}

const MEMBERS: Member[] = [
  { id: "1", name: "Riad Salameh", email: "riad@distributor-a.nl", role: "Owner" },
  { id: "2", name: "Johan de Vries", email: "johan@distributor-a.nl", role: "Editor" },
  { id: "3", name: "Pieter Janssen", email: "pieter@distributor-a.nl", role: "Viewer" },
];

export function SideoverDemo() {
  const [variant, setVariant] = useState<Variant>("active");
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("members");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <ControlGroup label="Variant">
          {VARIANTS.map((v) => (
            <Chip key={v} active={variant === v} onClick={() => setVariant(v)}>
              {VARIANT_LABELS[v]}
            </Chip>
          ))}
        </ControlGroup>
        <ControlGroup label="Tip">
          <span className="text-xs text-[var(--color-text-muted)] leading-snug">
            Click <em>Open Side over</em> to slide the panel in from the right. Close via the X,
            the overlay, or <kbd>Esc</kbd>. The <em>Pending</em> variant adds a warning Toast and
            an empty-state CTA inside the body.
          </span>
        </ControlGroup>
      </div>

      <div className="flex items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-12 min-h-[160px]">
        <Button
          variant="filled"
          intent="primary"
          size="lg"
          onClick={() => setOpen(true)}
        >
          Open {VARIANT_LABELS[variant]} Side over
        </Button>
      </div>

      {open && (
        <SideoverOverlay onClose={() => setOpen(false)}>
          <SideoverPanel variant={variant} activeTab={activeTab} onTabChange={setActiveTab} onClose={() => setOpen(false)} />
        </SideoverOverlay>
      )}

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">All variants — inline</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4 sm:p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] overflow-x-auto">
          {VARIANTS.map((v) => (
            <div key={v} className="flex flex-col items-start gap-2">
              <div
                style={{
                  transform: "scale(0.75)",
                  transformOrigin: "top left",
                  width: 543 * 0.75,
                  height: 720 * 0.75,
                  overflow: "hidden",
                }}
              >
                <SideoverPanel
                  variant={v}
                  activeTab={activeTab}
                  onTabChange={() => undefined}
                  onClose={() => undefined}
                  inline
                />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {VARIANT_LABELS[v]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SideoverOverlay({
  children,
  onClose,
}: {
  children: ReactNode;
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
        justifyContent: "flex-end",
        zIndex: 50,
      }}
    >
      <div onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        {children}
      </div>
    </div>
  );
}

interface SideoverPanelProps {
  variant: Variant;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onClose: () => void;
  inline?: boolean;
}

function SideoverPanel({ variant, activeTab, onTabChange, onClose, inline = false }: SideoverPanelProps) {
  const isPending = variant === "pending";
  return (
    <aside
      style={{
        width: 543,
        height: inline ? 720 : "100vh",
        background: "var(--color-surface)",
        display: "flex",
        flexDirection: "column",
        borderRadius: inline ? 12 : "12px 0 0 12px",
        boxShadow: "10px 0 30px rgba(0, 0, 0, 0.15)",
        overflow: "hidden",
        fontFamily: "var(--font-sans)",
      }}
    >
      {/* Header */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "20px 24px",
          borderBottom: "1px solid var(--color-gray-100)",
        }}
      >
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
          <Avatar pending={isPending} initials="RS" />
          <div style={{ minWidth: 0 }}>
            <h2
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: "var(--color-gray-900)",
                lineHeight: 1.2,
                margin: 0,
              }}
            >
              Distribuidor {isPending ? "pendiente" : "activo"}
            </h2>
            <p
              style={{
                fontSize: 12,
                color: "var(--color-gray-600)",
                lineHeight: 1.2,
                marginTop: 2,
                margin: 0,
              }}
            >
              {isPending ? "Awaiting activation" : "Active partner since 2024"}
            </p>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <HeaderIconButton aria-label="Edit">
            <RiPencilLine size={18} aria-hidden="true" />
          </HeaderIconButton>
          <HeaderIconButton aria-label="More actions">
            <RiMore2Line size={18} aria-hidden="true" />
          </HeaderIconButton>
        </div>
        <HeaderIconButton aria-label="Close" onClick={onClose}>
          <RiCloseLine size={20} aria-hidden="true" />
        </HeaderIconButton>
      </header>

      {/* Body */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 16,
          padding: 24,
          flex: 1,
          overflowY: "auto",
        }}
      >
        {/* Container (record summary) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, paddingBottom: 20 }}>
          <Field label="Email" value="contact@distributor-a.nl" icon={<RiMailLine size={14} />} />
          <Field label="Country" value="Netherlands" />
        </div>

        {/* Pending: warning toast */}
        {isPending && (
          <div
            role="status"
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 8,
              padding: 12,
              borderRadius: 12,
              background: "var(--color-yellow-50)",
              border: "1px solid var(--color-yellow-700)",
            }}
          >
            <RiAlertLine size={20} color="var(--color-yellow-700)" aria-hidden="true" />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
              <strong
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--color-yellow-900)",
                  lineHeight: 1.2,
                }}
              >
                Toast Event
              </strong>
              <span style={{ fontSize: 12, color: "var(--color-yellow-900)", lineHeight: 1.4 }}>
                This distributor is pending to activation, please set terms first.
              </span>
            </div>
            <Button variant="ghost" intent="warning" size="sm">
              Set terms
            </Button>
          </div>
        )}

        {/* Tabs */}
        <div role="tablist" style={{ display: "flex", gap: 8 }}>
          {[
            { value: "members", label: "Members" },
            { value: "files", label: "Files" },
            { value: "history", label: "History" },
          ].map((tab) => (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.value}
              onClick={() => onTabChange(tab.value)}
              style={{
                padding: 8,
                background:
                  activeTab === tab.value ? "var(--color-green-100)" : "transparent",
                color:
                  activeTab === tab.value
                    ? "var(--color-green-600)"
                    : "var(--color-gray-600)",
                border: 0,
                borderRadius: 8,
                cursor: "pointer",
                fontFamily: "var(--font-sans)",
                fontSize: 14,
                fontWeight: 500,
                lineHeight: 1.2,
                transitionProperty: "background-color, color",
                transitionDuration: "150ms",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Title + action row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          <h3
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: "var(--color-gray-900)",
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            Members
          </h3>
          <Button
            variant="outlined"
            intent="secondary"
            size="sm"
            disabled={isPending}
            leadingIcon={<RiAddLine size={12} aria-hidden="true" />}
          >
            Invite
          </Button>
        </div>

        {/* Body content */}
        {isPending ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              padding: "40px 0",
            }}
          >
            <span style={{ fontSize: 14, color: "var(--color-gray-600)" }}>
              No members yet — set the activation terms to start inviting.
            </span>
            <Button variant="filled" intent="primary" size="md">
              Set terms
            </Button>
          </div>
        ) : (
          <ul
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              listStyle: "none",
              padding: 0,
              margin: 0,
            }}
          >
            {MEMBERS.map((m) => (
              <MemberRow key={m.id} member={m} />
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}

function HeaderIconButton({
  children,
  onClick,
  "aria-label": ariaLabel,
}: {
  children: ReactNode;
  onClick?: () => void;
  "aria-label": string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 32,
        height: 32,
        background: "transparent",
        border: 0,
        borderRadius: 8,
        cursor: "pointer",
        color: "var(--color-gray-700)",
        transitionProperty: "background-color, color",
        transitionDuration: "150ms",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--color-gray-100)";
        e.currentTarget.style.color = "var(--color-gray-900)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.color = "var(--color-gray-700)";
      }}
    >
      {children}
    </button>
  );
}

function Avatar({ initials, pending }: { initials: string; pending?: boolean }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 40,
        height: 40,
        borderRadius: 9999,
        background: pending ? "var(--color-yellow-50)" : "var(--color-green-50)",
        color: pending ? "var(--color-yellow-700)" : "var(--color-green-700)",
        fontFamily: "var(--font-sans)",
        fontSize: 14,
        fontWeight: 600,
        flexShrink: 0,
      }}
    >
      {initials}
    </span>
  );
}

function Field({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: ReactNode;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <span
        style={{
          fontSize: 10,
          fontWeight: 500,
          color: "var(--color-secondary-600)",
          lineHeight: 1.2,
          textTransform: "uppercase",
          letterSpacing: "0.04em",
        }}
      >
        {label}
      </span>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          fontSize: 14,
          color: "var(--color-gray-900)",
          lineHeight: 1.4,
        }}
      >
        {icon && (
          <span style={{ display: "inline-flex", color: "var(--color-gray-600)" }}>{icon}</span>
        )}
        {value}
      </span>
    </div>
  );
}

function MemberRow({ member }: { member: Member }) {
  const [isHovered, setIsHovered] = useState(false);
  const style: CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: 8,
    borderRadius: 8,
    background: isHovered ? "var(--color-gray-50)" : "transparent",
    cursor: "pointer",
    transitionProperty: "background-color",
    transitionDuration: "150ms",
  };
  const initials = member.name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
  return (
    <li
      style={style}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 32,
          height: 32,
          borderRadius: 9999,
          background: "var(--color-secondary-100)",
          color: "var(--color-secondary-800)",
          fontFamily: "var(--font-sans)",
          fontSize: 11,
          fontWeight: 600,
          flexShrink: 0,
        }}
      >
        {initials}
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          style={{
            fontSize: 13,
            fontWeight: 500,
            color: "var(--color-gray-900)",
            margin: 0,
            lineHeight: 1.2,
          }}
        >
          {member.name}
        </p>
        <p
          style={{
            fontSize: 11,
            color: "var(--color-gray-600)",
            margin: 0,
            lineHeight: 1.2,
            marginTop: 2,
          }}
        >
          {member.email}
        </p>
      </div>
      <span
        style={{
          fontSize: 11,
          fontWeight: 500,
          color: "var(--color-gray-600)",
          padding: "2px 8px",
          borderRadius: 9999,
          background: "var(--color-gray-100)",
        }}
      >
        {member.role}
      </span>
    </li>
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
