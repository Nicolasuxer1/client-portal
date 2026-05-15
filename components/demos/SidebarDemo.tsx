"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import {
  RiDashboardLine,
  RiFolder4Line,
  RiFileList3Line,
  RiTeamLine,
  RiSettings4Line,
  RiNotification3Line,
  RiSidebarFoldLine,
  RiSidebarUnfoldLine,
} from "@remixicon/react";

type SidebarState = "open" | "close";
type ForcedInteraction = "auto" | "default" | "hover" | "focus";

interface MenuItem {
  key: string;
  label: string;
  icon: ReactNode;
  badge?: boolean;
}

const MENU_ITEMS: MenuItem[] = [
  { key: "overview", label: "Overview", icon: <RiDashboardLine size={20} aria-hidden="true" /> },
  { key: "projects", label: "Projects", icon: <RiFolder4Line size={20} aria-hidden="true" /> },
  { key: "quotes", label: "Quotes", icon: <RiFileList3Line size={20} aria-hidden="true" />, badge: true },
  { key: "distributors", label: "Distributors", icon: <RiTeamLine size={20} aria-hidden="true" /> },
  { key: "notifications", label: "Notifications", icon: <RiNotification3Line size={20} aria-hidden="true" />, badge: true },
  { key: "settings", label: "Settings", icon: <RiSettings4Line size={20} aria-hidden="true" /> },
];

export function SidebarDemo() {
  const [state, setState] = useState<SidebarState>("open");
  const [activeKey, setActiveKey] = useState("overview");
  const [forcedInteraction, setForcedInteraction] = useState<ForcedInteraction>("auto");
  const [showBadges, setShowBadges] = useState(true);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <ControlGroup label="State">
          {(["open", "close"] as const).map((s) => (
            <Chip key={s} active={state === s} onClick={() => setState(s)}>
              {s === "open" ? "Open" : "Close (collapsed)"}
            </Chip>
          ))}
        </ControlGroup>
        <ControlGroup label="Force interaction">
          {(["auto", "default", "hover", "focus"] as const).map((i) => (
            <Chip
              key={i}
              active={forcedInteraction === i}
              onClick={() => setForcedInteraction(i)}
            >
              {i}
            </Chip>
          ))}
        </ControlGroup>
        <ControlGroup label="Anatomy">
          <Chip active={showBadges} onClick={() => setShowBadges((v) => !v)}>
            Badges
          </Chip>
        </ControlGroup>
        <ControlGroup label="Tip">
          <span className="text-xs text-[var(--color-text-muted)] leading-snug">
            Click items to set the active selection. Toggle <em>State</em> to collapse / expand,
            and use <em>Force interaction</em> to inspect the menu options at default / hover /
            focus.
          </span>
        </ControlGroup>
      </div>

      <div className="flex items-stretch rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] overflow-x-auto min-h-[480px]">
        <Sidebar
          state={state}
          activeKey={activeKey}
          onChange={setActiveKey}
          onToggle={() => setState((s) => (s === "open" ? "close" : "open"))}
          showBadges={showBadges}
          forcedInteraction={forcedInteraction}
        />
        <div className="flex-1 flex items-center justify-center p-12 text-sm text-[var(--color-text-secondary)]">
          <div className="flex flex-col gap-2 items-center">
            <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
              Selected
            </span>
            <strong className="text-lg text-[var(--color-text-primary)]">
              {MENU_ITEMS.find((i) => i.key === activeKey)?.label}
            </strong>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Sidebar-menu-option — all interactions
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {(["default", "hover", "focus"] as const).map((s) => (
            <div key={s} className="flex flex-col items-start gap-2">
              <div style={{ position: "relative", width: 200 }}>
                <SidebarOption
                  label="Sidebar option"
                  icon={<RiDashboardLine size={20} aria-hidden="true" />}
                  state="open"
                  interaction={s}
                  showBadge={s !== "default"}
                  onClick={() => undefined}
                />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {s}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Sidebar-menu-option (collapsed) — all interactions
        </p>
        <div className="flex flex-wrap items-center gap-6 p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {(["default", "hover", "focus"] as const).map((s) => (
            <div key={s} className="flex flex-col items-center gap-2">
              <div style={{ position: "relative" }}>
                <SidebarOption
                  icon={<RiDashboardLine size={20} aria-hidden="true" />}
                  state="close"
                  interaction={s}
                  showBadge={s !== "default"}
                  onClick={() => undefined}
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

interface SidebarProps {
  state: SidebarState;
  activeKey: string;
  onChange: (key: string) => void;
  onToggle: () => void;
  showBadges: boolean;
  forcedInteraction: ForcedInteraction;
}

function Sidebar({
  state,
  activeKey,
  onChange,
  onToggle,
  showBadges,
  forcedInteraction,
}: SidebarProps) {
  const width = state === "open" ? 256 : 64;

  return (
    <aside
      style={{
        display: "flex",
        flexDirection: "column",
        width,
        background: "var(--color-surface)",
        borderRight: "1px solid var(--color-gray-200)",
        transition: "width 200ms ease",
        fontFamily: "var(--font-sans)",
        flexShrink: 0,
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: state === "open" ? "space-between" : "center",
          padding: 16,
          borderBottom: "1px solid var(--color-gray-200)",
          minHeight: 64,
        }}
      >
        {state === "open" && <GreenspecLogo />}
        <button
          type="button"
          aria-label={state === "open" ? "Collapse sidebar" : "Expand sidebar"}
          onClick={onToggle}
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
            transitionProperty: "background-color",
            transitionDuration: "150ms",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--color-gray-100)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
          }}
        >
          {state === "open" ? (
            <RiSidebarFoldLine size={20} aria-hidden="true" />
          ) : (
            <RiSidebarUnfoldLine size={20} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Menu */}
      <nav style={{ display: "flex", flexDirection: "column", gap: 4, padding: 12, flex: 1 }}>
        {MENU_ITEMS.map((item) => (
          <SidebarOption
            key={item.key}
            icon={item.icon}
            label={state === "open" ? item.label : undefined}
            state={state}
            isActive={item.key === activeKey}
            forcedInteraction={forcedInteraction}
            showBadge={showBadges && Boolean(item.badge)}
            onClick={() => onChange(item.key)}
          />
        ))}
      </nav>

      {/* Profile card */}
      <div
        style={{
          padding: 12,
          borderTop: "1px solid var(--color-gray-200)",
        }}
      >
        {state === "open" ? (
          <ProfileCard name="Nicolás Vargas" email="nicolas.vargas@company.com" />
        ) : (
          <div style={{ display: "flex", justifyContent: "center" }}>
            <ProfilePhoto initials="NV" />
          </div>
        )}
      </div>
    </aside>
  );
}

interface SidebarOptionProps {
  icon: ReactNode;
  label?: string;
  state: SidebarState;
  isActive?: boolean;
  interaction?: "default" | "hover" | "focus";
  forcedInteraction?: ForcedInteraction;
  showBadge?: boolean;
  onClick: () => void;
}

function SidebarOption({
  icon,
  label,
  state,
  isActive = false,
  interaction,
  forcedInteraction = "auto",
  showBadge = false,
  onClick,
}: SidebarOptionProps) {
  const [isHovered, setIsHovered] = useState(false);

  const renderInteraction: "default" | "hover" | "focus" =
    interaction !== undefined
      ? interaction
      : forcedInteraction !== "auto"
      ? (forcedInteraction as "default" | "hover" | "focus")
      : isActive
      ? "focus"
      : isHovered
      ? "hover"
      : "default";

  const isCollapsed = state === "close";

  const style: CSSProperties = {
    position: "relative",
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: 12,
    border: 0,
    borderRadius: 8,
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: "150ms",
    width: isCollapsed ? 40 : "100%",
    height: 40,
    justifyContent: isCollapsed ? "center" : "flex-start",
    fontFamily: "var(--font-sans)",
    fontSize: 14,
    fontWeight: 400,
    lineHeight: 1.4,
    ...interactionStyle(renderInteraction),
  };

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-current={renderInteraction === "focus" ? "page" : undefined}
      style={style}
    >
      {renderInteraction === "focus" && (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            // The nav has padding 12; offsetting the bar by -12 places it
            // flush with the sidebar container's left edge.
            left: -12,
            top: "50%",
            transform: "translateY(-50%)",
            width: 3,
            height: 26,
            borderRadius: "0 9999px 9999px 0",
            background: "var(--color-green-600)",
          }}
        />
      )}
      <span
        style={{
          position: "relative",
          display: "inline-flex",
          color: iconColor(renderInteraction),
        }}
      >
        {icon}
        {showBadge && (
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              top: -1,
              right: -1,
              width: 6,
              height: 6,
              borderRadius: 9999,
              background: "var(--color-red-600)",
              border: "1px solid var(--color-surface)",
            }}
          />
        )}
      </span>
      {!isCollapsed && label && <span>{label}</span>}
    </button>
  );
}

function interactionStyle(state: "default" | "hover" | "focus"): CSSProperties {
  if (state === "focus") {
    return {
      background: "var(--color-green-50)",
      color: "var(--color-green-600)",
    };
  }
  if (state === "hover") {
    return {
      background: "var(--color-secondary-100)",
      color: "var(--color-secondary-900)",
    };
  }
  return {
    background: "transparent",
    color: "var(--color-secondary-700)",
  };
}

function iconColor(state: "default" | "hover" | "focus") {
  if (state === "focus") return "var(--color-green-600)";
  if (state === "hover") return "var(--color-secondary-900)";
  return "var(--color-secondary-700)";
}

function GreenspecLogo() {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontFamily: "var(--font-sans)",
        fontWeight: 700,
        fontSize: 18,
        color: "#2DAB66",
        letterSpacing: "-0.01em",
        lineHeight: 1,
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3c5 0 9 4 9 9 0 4.5-3.5 8.5-8 9-1-3-1-6 0-9 1-3 4-6 8-7-3 .5-6 2.5-8 5-2 2.5-3 5.5-3 9 0-5 4-9 9-9"
          fill="#2DAB66"
        />
      </svg>
      Greenspec
    </span>
  );
}

function ProfilePhoto({ initials }: { initials: string }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 30,
        height: 30,
        borderRadius: 9999,
        background: "var(--color-green-50)",
        color: "var(--color-green-700)",
        fontFamily: "var(--font-sans)",
        fontSize: 10,
        fontWeight: 600,
      }}
    >
      {initials}
    </span>
  );
}

function ProfileCard({ name, email }: { name: string; email: string }) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <button
      type="button"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: 8,
        width: "100%",
        border: 0,
        borderRadius: 8,
        background: isHovered ? "var(--color-secondary-100)" : "transparent",
        cursor: "pointer",
        transitionProperty: "background-color",
        transitionDuration: "150ms",
        fontFamily: "var(--font-sans)",
        textAlign: "left",
      }}
    >
      <ProfilePhoto initials="NV" />
      <div style={{ flex: 1, minWidth: 0, overflow: "hidden" }}>
        <p
          style={{
            fontSize: 12,
            fontWeight: 400,
            color: "var(--color-gray-700)",
            margin: 0,
            lineHeight: 1.2,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {name}
        </p>
        <p
          style={{
            fontSize: 10,
            fontWeight: 400,
            color: "var(--color-gray-600)",
            margin: 0,
            lineHeight: 1.2,
            marginTop: 2,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {email}
        </p>
      </div>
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
