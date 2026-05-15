"use client";

import { useState, type CSSProperties } from "react";
import {
  RiFileExcel2Fill,
  RiFilePdf2Fill,
  RiFileWord2Fill,
  RiFileLine,
  RiCloseLine,
} from "@remixicon/react";

type State = "loading" | "completed" | "failed" | "read-only";
type FileType = "excel" | "pdf" | "word" | "other";

const STATES: State[] = ["loading", "completed", "failed", "read-only"];
const FILE_TYPES: FileType[] = ["excel", "pdf", "word", "other"];

const STATE_LABEL: Record<State, string> = {
  loading: "Loading",
  completed: "Completed",
  failed: "Failed",
  "read-only": "Read only",
};

const FILE_TYPE_LABEL: Record<FileType, string> = {
  excel: "Excel",
  pdf: "PDF",
  word: "Word",
  other: "Other",
};

function FileIcon({ type, size = 18 }: { type: FileType; size?: number }) {
  if (type === "excel") return <RiFileExcel2Fill size={size} color="#107C41" aria-hidden="true" />;
  if (type === "pdf") return <RiFilePdf2Fill size={size} color="#DC2626" aria-hidden="true" />;
  if (type === "word") return <RiFileWord2Fill size={size} color="#2B579A" aria-hidden="true" />;
  return <RiFileLine size={size} color="var(--color-gray-600)" aria-hidden="true" />;
}

interface DemoFileCardProps {
  state: State;
  fileType: FileType;
  name?: string;
  size?: string;
  uploadedAt?: string;
  initialProgress?: number;
  width?: number | string;
}

function DemoFileCard({
  state,
  fileType,
  name = "QT-APR-001.xls",
  size = "7MB",
  uploadedAt = "10 April 26",
  initialProgress = 40,
  width = 495,
}: DemoFileCardProps) {
  const [progress, setProgress] = useState(initialProgress);

  const cardStyle: CSSProperties = {
    width,
    background: "var(--color-surface)",
    border: "1px solid var(--color-gray-200)",
    borderRadius: 12,
    boxSizing: "border-box",
  };

  if (state === "loading") {
    return (
      <div
        style={{ ...cardStyle, padding: 16, display: "flex", flexDirection: "column", gap: 4 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <IconBox type={fileType} />
          <Details name={name} sub={`Date: ${uploadedAt}   Size: ${size}`} />
          <CloseButton />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4 }}>
          <div
            style={{
              flex: 1,
              height: 6,
              borderRadius: 9999,
              background: "var(--color-gray-100)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                background: "var(--color-green-600)",
                transition: "width 200ms ease",
              }}
            />
          </div>
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 10,
              color: "var(--color-gray-600)",
            }}
          >
            {progress}%
          </span>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <button
            type="button"
            onClick={() => setProgress((p) => Math.max(0, p - 10))}
            className="text-[10px] px-2 py-0.5 rounded border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--color-gray-100)]"
          >
            −10%
          </button>
          <button
            type="button"
            onClick={() => setProgress((p) => Math.min(100, p + 10))}
            className="text-[10px] px-2 py-0.5 rounded border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--color-gray-100)]"
          >
            +10%
          </button>
        </div>
      </div>
    );
  }

  if (state === "failed") {
    return (
      <div style={{ ...cardStyle, padding: 16, display: "flex", alignItems: "center", gap: 12 }}>
        <span
          style={{
            display: "inline-flex",
            padding: 8,
            borderRadius: 12,
            background: "var(--color-red-50)",
          }}
        >
          <RiFileLine size={18} color="var(--color-red-600)" aria-hidden="true" />
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 12,
              fontWeight: 500,
              color: "var(--color-gray-900)",
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            {name}
          </p>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 10,
              color: "var(--color-red-600)",
              margin: 0,
              lineHeight: 1.2,
              marginTop: 2,
            }}
          >
            Upload failed — try again
          </p>
        </div>
        <button
          type="button"
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 12,
            fontWeight: 500,
            color: "var(--color-green-600)",
            background: "transparent",
            border: 0,
            cursor: "pointer",
            padding: 0,
          }}
        >
          Retry
        </button>
        <CloseButton />
      </div>
    );
  }

  if (state === "read-only") {
    return (
      <div
        style={{
          ...cardStyle,
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <IconBox type={fileType} />
        <Details name={name} sub={`Date: ${uploadedAt}   Size: ${size}`} />
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 12,
            fontWeight: 500,
            color: "var(--color-green-600)",
            textDecoration: "none",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
          onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
        >
          View
        </a>
      </div>
    );
  }

  // completed
  return (
    <div style={{ ...cardStyle, padding: 16, display: "flex", alignItems: "center", gap: 12 }}>
      <IconBox type={fileType} />
      <Details name={name} sub={`Date: ${uploadedAt}   Size: ${size}`} />
      <CloseButton />
    </div>
  );
}

function IconBox({ type }: { type: FileType }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: 8,
        borderRadius: 12,
        background: "var(--color-gray-100)",
      }}
    >
      <FileIcon type={type} />
    </span>
  );
}

function Details({ name, sub }: { name: string; sub: string }) {
  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 12,
          fontWeight: 500,
          color: "var(--color-gray-900)",
          margin: 0,
          lineHeight: 1.2,
        }}
      >
        {name}
      </p>
      <p
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: 10,
          color: "var(--color-gray-600)",
          margin: 0,
          lineHeight: 1.2,
          marginTop: 2,
        }}
      >
        {sub}
      </p>
    </div>
  );
}

function CloseButton() {
  return (
    <button
      type="button"
      aria-label="Remove file"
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
        color: "var(--color-secondary-600)",
        transitionProperty: "background-color, color",
        transitionDuration: "150ms",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--color-gray-100)";
        e.currentTarget.style.color = "var(--color-gray-900)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.color = "var(--color-secondary-600)";
      }}
    >
      <RiCloseLine size={14} />
    </button>
  );
}

export function FileCardDemo() {
  const [state, setState] = useState<State>("completed");
  const [fileType, setFileType] = useState<FileType>("excel");

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <ControlGroup label="State">
          {STATES.map((s) => (
            <Chip key={s} active={state === s} onClick={() => setState(s)}>
              {STATE_LABEL[s]}
            </Chip>
          ))}
        </ControlGroup>
        <ControlGroup label="File type">
          {FILE_TYPES.map((t) => (
            <Chip key={t} active={fileType === t} onClick={() => setFileType(t)}>
              {FILE_TYPE_LABEL[t]}
            </Chip>
          ))}
        </ControlGroup>
        <ControlGroup label="Tip">
          <span className="text-xs text-[var(--color-text-muted)] leading-snug">
            In Loading state, use the ±10% buttons to step the progress bar manually. Switch the
            file type to see icon colours change.
          </span>
        </ControlGroup>
      </div>

      <div className="flex items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-12">
        <DemoFileCard
          state={state}
          fileType={fileType}
          name={
            fileType === "pdf"
              ? "Project-brief.pdf"
              : fileType === "word"
              ? "Spec-v3.docx"
              : fileType === "other"
              ? "notes.txt"
              : "QT-APR-001.xls"
          }
        />
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">All states</p>
        <div className="flex flex-col items-center gap-3 p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {STATES.map((s) => (
            <div key={s} className="flex flex-col items-start gap-1">
              <DemoFileCard state={s} fileType={fileType} />
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {STATE_LABEL[s]}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">File types</p>
        <div className="flex flex-col items-center gap-3 p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {FILE_TYPES.map((t) => (
            <div key={t} className="flex flex-col items-start gap-1">
              <DemoFileCard
                state="completed"
                fileType={t}
                name={
                  t === "pdf"
                    ? "Project-brief.pdf"
                    : t === "word"
                    ? "Spec-v3.docx"
                    : t === "other"
                    ? "notes.txt"
                    : "QT-APR-001.xls"
                }
              />
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {FILE_TYPE_LABEL[t]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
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
