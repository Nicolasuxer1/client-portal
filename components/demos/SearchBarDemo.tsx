"use client";

import { useMemo, useState } from "react";
import { RiUser3Line } from "@remixicon/react";
import {
  SearchBar,
  type SearchBarSize,
  type SearchBarForcedState,
} from "@/components/ds/SearchBar";

const SIZE_OPTIONS: SearchBarSize[] = ["sm", "md", "lg"];
const FORCED_STATE_OPTIONS: SearchBarForcedState[] = [
  "auto",
  "default",
  "hover",
  "focus",
];

const USERS = [
  "Jonah Weber",
  "Juan Lopez",
  "Carlos Smith",
  "Sophie Turner",
  "Joan Walker",
  "Riad Salameh",
  "Johan de Vries",
  "Pieter Janssen",
];

export function SearchBarDemo() {
  const [size, setSize] = useState<SearchBarSize>("md");
  const [shortcut, setShortcut] = useState<boolean>(true);
  const [forceState, setForceState] = useState<SearchBarForcedState>("auto");
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);

  const [userQuery, setUserQuery] = useState("");
  const filteredUsers = useMemo(
    () =>
      USERS.filter((u) =>
        u.toLowerCase().includes(userQuery.toLowerCase().trim())
      ),
    [userQuery]
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <ControlGroup label="Size">
          <div className="flex flex-wrap gap-1.5">
            {SIZE_OPTIONS.map((s) => (
              <Pill key={s} active={size === s} onClick={() => setSize(s)}>
                {s}
              </Pill>
            ))}
          </div>
        </ControlGroup>
        <ControlGroup label="Shortcut (⌘K)">
          <div className="flex flex-wrap gap-1.5">
            <Pill active={shortcut} onClick={() => setShortcut(true)}>
              On
            </Pill>
            <Pill active={!shortcut} onClick={() => setShortcut(false)}>
              Off
            </Pill>
          </div>
        </ControlGroup>
        <ControlGroup label="Force state">
          <div className="flex flex-wrap gap-1.5">
            {FORCED_STATE_OPTIONS.map((s) => (
              <Pill
                key={s}
                active={forceState === s}
                onClick={() => setForceState(s)}
              >
                {s}
              </Pill>
            ))}
          </div>
        </ControlGroup>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Live input — type, hover, focus
        </p>
        <div
          className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-8"
          style={{ minHeight: 140 }}
        >
          <div style={{ maxWidth: 320 }}>
            <SearchBar
              size={size}
              shortcut={shortcut}
              forceState={forceState}
              value={value}
              onChange={setValue}
              onSubmit={(v) => setSubmitted(v)}
              placeholder="Search"
            />
          </div>
          <div className="mt-4 flex flex-col gap-1 text-xs text-[var(--color-text-muted)]">
            <span>
              Value:{" "}
              <code className="text-[var(--color-text-secondary)]">
                {value || "—"}
              </code>
            </span>
            <span>
              Last Enter submission:{" "}
              <code className="text-[var(--color-text-secondary)]">
                {submitted ?? "—"}
              </code>
            </span>
            {shortcut && (
              <span>
                Press <kbd className="px-1 py-0.5 rounded bg-[var(--color-gray-100)] text-[10px]">⌘K</kbd>{" "}
                (or <kbd className="px-1 py-0.5 rounded bg-[var(--color-gray-100)] text-[10px]">Ctrl+K</kbd>)
                anywhere on the page to focus this input.
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          All sizes &times; states — static catalog
        </p>
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 sm:p-6 overflow-x-auto">
          <table className="w-full min-w-[680px]" style={{ borderCollapse: "separate", borderSpacing: "12px 16px" }}>
            <thead>
              <tr>
                <th />
                {(["default", "hover", "focus"] as const).map((s) => (
                  <th
                    key={s}
                    className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium text-left"
                  >
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SIZE_OPTIONS.map((s) => (
                <tr key={s}>
                  <td
                    className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-medium align-middle"
                    style={{ width: 32 }}
                  >
                    {s}
                  </td>
                  {(["default", "hover", "focus"] as const).map((state) => (
                    <td key={state} style={{ width: 220 }}>
                      <SearchBar
                        size={s}
                        forceState={state}
                        placeholder="Search"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Embedded in a dropdown — filter long option lists
        </p>
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-8">
          <div
            style={{
              width: 280,
              padding: 4,
              borderRadius: 12,
              border: "1px solid var(--color-gray-200)",
              background: "var(--color-surface)",
              boxShadow: "4px 4px 20px 0 rgba(0,0,0,0.05)",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <SearchBar
              size="md"
              value={userQuery}
              onChange={setUserQuery}
              placeholder="Search user"
            />
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                maxHeight: 200,
                overflowY: "auto",
              }}
            >
              {filteredUsers.length === 0 ? (
                <li
                  style={{
                    padding: "8px 12px",
                    fontFamily: "var(--font-sans)",
                    fontSize: 13,
                    color: "var(--color-text-muted)",
                  }}
                >
                  No matches
                </li>
              ) : (
                filteredUsers.map((u) => (
                  <li key={u}>
                    <UserRow name={u} />
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function UserRow({ name }: { name: string }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      type="button"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex",
        width: "100%",
        alignItems: "center",
        gap: 8,
        padding: "8px 12px",
        background: hover ? "var(--color-gray-100)" : "transparent",
        border: 0,
        borderRadius: 8,
        fontFamily: "var(--font-sans)",
        fontSize: 14,
        color: "var(--color-text-primary)",
        cursor: "pointer",
        textAlign: "left",
        transitionProperty: "background-color",
        transitionDuration: "120ms",
      }}
    >
      <RiUser3Line size={16} aria-hidden="true" style={{ color: "var(--color-gray-700)" }} />
      {name}
    </button>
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
