"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import {
  RiDashboardLine,
  RiFileList3Line,
  RiTimeLine,
  RiSettings4Line,
  RiTeamLine,
} from "@remixicon/react";

type ForcedState = "auto" | "default" | "hover" | "active";

interface TabItem {
  value: string;
  label: string;
  icon: ReactNode;
  badge?: number;
}

const TABS: TabItem[] = [
  { value: "overview", label: "Overview", icon: <RiDashboardLine size={16} aria-hidden="true" />, badge: 4 },
  { value: "files", label: "Files", icon: <RiFileList3Line size={16} aria-hidden="true" />, badge: 12 },
  { value: "history", label: "History", icon: <RiTimeLine size={16} aria-hidden="true" />, badge: undefined },
  { value: "team", label: "Team", icon: <RiTeamLine size={16} aria-hidden="true" />, badge: 3 },
  { value: "settings", label: "Settings", icon: <RiSettings4Line size={16} aria-hidden="true" />, badge: undefined },
];

const FORCED_STATES: ForcedState[] = ["auto", "default", "hover", "active"];

export function TabsDemo() {
  const [active, setActive] = useState("overview");
  const [showIcons, setShowIcons] = useState(true);
  const [showBadges, setShowBadges] = useState(true);
  const [forcedState, setForcedState] = useState<ForcedState>("auto");

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <ControlGroup label="Anatomy">
          <Chip active={showIcons} onClick={() => setShowIcons((v) => !v)}>
            Icons
          </Chip>
          <Chip active={showBadges} onClick={() => setShowBadges((v) => !v)}>
            Badges
          </Chip>
        </ControlGroup>
        <ControlGroup label="Force state (single-tab gallery)">
          {FORCED_STATES.map((s) => (
            <Chip key={s} active={forcedState === s} onClick={() => setForcedState(s)}>
              {s}
            </Chip>
          ))}
        </ControlGroup>
        <ControlGroup label="Tip">
          <span className="text-xs text-[var(--color-text-muted)] leading-snug">
            Click a tab to switch the selection. Hover any tab to see the subtle gray fill. The
            single-tab gallery below uses <em>Force state</em> to inspect each interaction in
            isolation.
          </span>
        </ControlGroup>
      </div>

      <div className="flex flex-col gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 min-h-[160px]">
        <div role="tablist" style={{ display: "flex", alignItems: "center", gap: 4, padding: 4 }}>
          {TABS.map((tab) => (
            <TabButton
              key={tab.value}
              tab={tab}
              isActive={tab.value === active}
              onClick={() => setActive(tab.value)}
              showIcon={showIcons}
              showBadge={showBadges}
            />
          ))}
        </div>
        <div className="px-2 text-sm text-[var(--color-text-secondary)]">
          Active tab: <strong className="text-[var(--color-text-primary)]">{active}</strong>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">All interactions</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {(["default", "hover", "active"] as const).map((s) => (
            <div key={s} className="flex flex-col items-start gap-2">
              <div style={tabStyle(s)}>
                {showIcons && (
                  <span style={{ display: "inline-flex", color: iconColor(s) }}>
                    <RiDashboardLine size={16} aria-hidden="true" />
                  </span>
                )}
                <span>Tab name</span>
                {showBadges && <Badge active={s === "active"}>4</Badge>}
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
          Forced state — entire row
        </p>
        <div className="p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          <div role="tablist" style={{ display: "flex", alignItems: "center", gap: 4, padding: 4 }}>
            {TABS.map((tab, i) => (
              <TabButton
                key={tab.value}
                tab={tab}
                isActive={forcedState === "active" ? i === 0 : tab.value === active}
                onClick={() => setActive(tab.value)}
                forcedState={forcedState}
                showIcon={showIcons}
                showBadge={showBadges}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface TabButtonProps {
  tab: TabItem;
  isActive: boolean;
  onClick: () => void;
  forcedState?: ForcedState;
  showIcon: boolean;
  showBadge: boolean;
}

function TabButton({
  tab,
  isActive,
  onClick,
  forcedState = "auto",
  showIcon,
  showBadge,
}: TabButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const renderState: "default" | "hover" | "active" =
    forcedState !== "auto"
      ? (forcedState as "default" | "hover" | "active")
      : isActive
      ? "active"
      : isHovered
      ? "hover"
      : "default";

  return (
    <button
      type="button"
      role="tab"
      aria-selected={renderState === "active"}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={tabStyle(renderState)}
    >
      {showIcon && (
        <span style={{ display: "inline-flex", color: iconColor(renderState) }}>{tab.icon}</span>
      )}
      <span>{tab.label}</span>
      {showBadge && tab.badge !== undefined && (
        <Badge active={renderState === "active"}>{tab.badge}</Badge>
      )}
    </button>
  );
}

function tabStyle(state: "default" | "hover" | "active"): CSSProperties {
  const base: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: 8,
    borderRadius: 8,
    border: 0,
    fontFamily: "var(--font-sans)",
    fontSize: 14,
    fontWeight: 500,
    lineHeight: 1.2,
    cursor: "pointer",
    transitionProperty: "background-color, color",
    transitionDuration: "150ms",
  };
  if (state === "active") {
    return {
      ...base,
      background: "var(--color-green-100)",
      color: "var(--color-green-600)",
    };
  }
  if (state === "hover") {
    return {
      ...base,
      background: "var(--color-secondary-100)",
      color: "var(--color-gray-700)",
    };
  }
  return {
    ...base,
    background: "transparent",
    color: "var(--color-gray-600)",
  };
}

function iconColor(state: "default" | "hover" | "active") {
  if (state === "active") return "var(--color-green-600)";
  if (state === "hover") return "var(--color-gray-700)";
  return "var(--color-gray-600)";
}

function Badge({
  active,
  children,
}: {
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: 14,
        height: 14,
        padding: "0 4px",
        borderRadius: 9999,
        background: active ? "var(--color-green-600)" : "var(--color-secondary-200)",
        color: active ? "var(--color-green-50)" : "var(--color-secondary-600)",
        fontFamily: "var(--font-sans)",
        fontSize: 8,
        fontWeight: 500,
        lineHeight: 1.2,
        flexShrink: 0,
      }}
    >
      {children}
    </span>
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
