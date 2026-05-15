"use client";

import { useState, useMemo, type CSSProperties, type ReactNode } from "react";
import {
  RiArrowUpDownLine,
  RiArrowUpLine,
  RiArrowDownLine,
  RiMore2Line,
} from "@remixicon/react";
import { StatusBadge, type StatusBadgeVariant } from "@/components/ds/StatusBadge";

type SortDir = "asc" | "desc";

interface Quote {
  id: string;
  reference: string;
  distributor: string;
  amount: number;
  status: "approved" | "pending" | "rejected" | "draft";
  date: string;
  owner: string;
}

const QUOTES: Quote[] = [
  { id: "1", reference: "QT-APR-001", distributor: "Greenspec NL", amount: 12450, status: "approved", date: "2026-04-10", owner: "Riad Salameh" },
  { id: "2", reference: "QT-APR-002", distributor: "Atrium Group",  amount: 8200,  status: "pending",  date: "2026-04-09", owner: "Johan de Vries" },
  { id: "3", reference: "QT-MAR-014", distributor: "Lakeshore",     amount: 21750, status: "approved", date: "2026-03-28", owner: "Riad Salameh" },
  { id: "4", reference: "QT-MAR-009", distributor: "Atrium Group",  amount: 4900,  status: "rejected", date: "2026-03-22", owner: "Pieter Janssen" },
  { id: "5", reference: "QT-MAR-001", distributor: "Greenspec NL",  amount: 15300, status: "draft",    date: "2026-03-12", owner: "Johan de Vries" },
];

type ColumnKey = "reference" | "distributor" | "amount" | "status" | "date" | "owner";

interface Column {
  key: ColumnKey;
  label: string;
  sortable: boolean;
  align?: "left" | "right";
  width: number;
}

const COLUMNS: Column[] = [
  { key: "reference", label: "Reference", sortable: true, width: 130 },
  { key: "distributor", label: "Distributor", sortable: true, width: 160 },
  { key: "amount", label: "Amount", sortable: true, align: "right", width: 120 },
  { key: "status", label: "Status", sortable: false, width: 130 },
  { key: "date", label: "Date", sortable: true, width: 110 },
  { key: "owner", label: "Owner", sortable: false, width: 160 },
];

export function TableDemo() {
  const [sortBy, setSortBy] = useState<ColumnKey>("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [selectedId, setSelectedId] = useState<string | null>("3");

  const onSort = (key: ColumnKey) => {
    const col = COLUMNS.find((c) => c.key === key);
    if (!col?.sortable) return;
    if (key === sortBy) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortBy(key);
      setSortDir("asc");
    }
  };

  const sortedRows = useMemo(() => {
    return [...QUOTES].sort((a, b) => {
      const av = a[sortBy];
      const bv = b[sortBy];
      if (typeof av === "number" && typeof bv === "number") {
        return sortDir === "asc" ? av - bv : bv - av;
      }
      return sortDir === "asc"
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
  }, [sortBy, sortDir]);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <ControlGroup label="Tip">
          <span className="text-xs text-[var(--color-text-muted)] leading-snug">
            Click sortable column headers (<em>Reference</em>, <em>Distributor</em>,{" "}
            <em>Amount</em>, <em>Date</em>) to toggle sort. Click any row to select it — the
            row&apos;s bottom divider thickens to <code>gray-600</code> per the Figma spec.
          </span>
        </ControlGroup>
        <ControlGroup label="Selected">
          <span className="text-xs text-[var(--color-text-secondary)] leading-snug">
            {selectedId
              ? QUOTES.find((q) => q.id === selectedId)?.reference
              : "No row selected"}
          </span>
        </ControlGroup>
      </div>

      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-8 overflow-x-auto">
        <div
          role="table"
          style={{
            fontFamily: "var(--font-sans)",
            minWidth: COLUMNS.reduce((sum, c) => sum + c.width, 0) + 48,
          }}
        >
          {/* Header */}
          <div
            role="row"
            style={{
              display: "flex",
              alignItems: "center",
              height: 54,
              padding: "0 12px",
              background: "var(--color-background-2)",
              border: "1px solid var(--color-gray-200)",
              borderRadius: 8,
              gap: 8,
            }}
          >
            {COLUMNS.map((col) => (
              <HeaderCell
                key={col.key}
                column={col}
                sortDir={sortBy === col.key ? sortDir : null}
                onClick={() => onSort(col.key)}
              />
            ))}
            <div style={{ width: 32, flexShrink: 0 }} />
          </div>

          {/* Body */}
          {sortedRows.map((row) => (
            <Row
              key={row.id}
              row={row}
              isSelected={row.id === selectedId}
              onClick={() => setSelectedId(row.id === selectedId ? null : row.id)}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Row states — preview
        </p>
        <div className="flex flex-col gap-1 p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {(["default", "hover", "focus"] as const).map((state) => (
            <div key={state} className="flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mt-3">
                {state}
              </span>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "8px 12px",
                  background: state === "hover" ? "var(--color-background-2)" : "transparent",
                  borderBottom: `1px solid ${
                    state === "focus" ? "var(--color-gray-600)" : "var(--color-gray-200)"
                  }`,
                  gap: 8,
                }}
              >
                <span style={{ flex: 1, fontSize: 14, color: "var(--color-gray-900)" }}>
                  QT-APR-001
                </span>
                <span style={{ flex: 1, fontSize: 14, color: "var(--color-gray-700)" }}>
                  Greenspec NL
                </span>
                <span style={{ width: 100, fontSize: 14, color: "var(--color-gray-900)", textAlign: "right" }}>
                  €12,450
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HeaderCell({
  column,
  sortDir,
  onClick,
}: {
  column: Column;
  sortDir: SortDir | null;
  onClick: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const isSortable = column.sortable;
  return (
    <button
      type="button"
      role="columnheader"
      onClick={onClick}
      disabled={!isSortable}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: column.align === "right" ? "flex-end" : "flex-start",
        gap: 4,
        width: column.width,
        padding: "0 4px",
        background: "transparent",
        border: 0,
        cursor: isSortable ? "pointer" : "default",
        fontFamily: "var(--font-sans)",
        fontSize: 14,
        fontWeight: 500,
        lineHeight: 1.2,
        color: isHovered && isSortable ? "var(--color-gray-900)" : "var(--color-gray-700)",
        transitionProperty: "color",
        transitionDuration: "120ms",
        flexShrink: 0,
      }}
    >
      <span>{column.label}</span>
      {isSortable && (
        <span style={{ display: "inline-flex", color: "var(--color-gray-500)" }}>
          {sortDir === "asc" ? (
            <RiArrowUpLine size={14} aria-hidden="true" />
          ) : sortDir === "desc" ? (
            <RiArrowDownLine size={14} aria-hidden="true" />
          ) : (
            <RiArrowUpDownLine size={14} aria-hidden="true" />
          )}
        </span>
      )}
    </button>
  );
}

function Row({
  row,
  isSelected,
  onClick,
}: {
  row: Quote;
  isSelected: boolean;
  onClick: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);

  const style: CSSProperties = {
    display: "flex",
    alignItems: "center",
    padding: "8px 12px",
    background: isHovered && !isSelected ? "var(--color-background-2)" : "transparent",
    borderBottom: `1px solid ${
      isSelected ? "var(--color-gray-600)" : "var(--color-gray-200)"
    }`,
    cursor: "pointer",
    gap: 8,
    transitionProperty: "background-color, border-color",
    transitionDuration: "120ms",
  };

  return (
    <div
      role="row"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-selected={isSelected}
      style={style}
    >
      <Cell value={row.reference} width={COLUMNS[0].width} primary />
      <Cell value={row.distributor} width={COLUMNS[1].width} />
      <Cell
        value={`€${row.amount.toLocaleString("en-US")}`}
        width={COLUMNS[2].width}
        align="right"
        primary
      />
      <Cell
        value={<StatusTag status={row.status} />}
        width={COLUMNS[3].width}
      />
      <Cell value={row.date} width={COLUMNS[4].width} />
      <Cell value={row.owner} width={COLUMNS[5].width} />
      <button
        type="button"
        aria-label="Row actions"
        onClick={(e) => e.stopPropagation()}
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
          flexShrink: 0,
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-gray-100)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
      >
        <RiMore2Line size={18} aria-hidden="true" />
      </button>
    </div>
  );
}

function Cell({
  value,
  width,
  align = "left",
  primary = false,
}: {
  value: ReactNode;
  width: number;
  align?: "left" | "right";
  primary?: boolean;
}) {
  return (
    <div
      style={{
        width,
        padding: "0 4px",
        textAlign: align,
        fontFamily: "var(--font-sans)",
        fontSize: 14,
        fontWeight: primary ? 500 : 400,
        lineHeight: 1.4,
        color: primary ? "var(--color-gray-900)" : "var(--color-gray-700)",
        flexShrink: 0,
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap",
      }}
    >
      {value}
    </div>
  );
}

function StatusTag({ status }: { status: Quote["status"] }) {
  const map: Record<Quote["status"], { variant: StatusBadgeVariant; label: string }> = {
    approved: { variant: "success", label: "Approved" },
    pending: { variant: "pending", label: "Pending" },
    rejected: { variant: "danger", label: "Rejected" },
    draft: { variant: "neutral", label: "Draft" },
  };
  const s = map[status];
  return <StatusBadge variant={s.variant}>{s.label}</StatusBadge>;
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
