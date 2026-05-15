"use client";

import { useState, useRef, type DragEvent, type CSSProperties } from "react";
import {
  RiUploadLine,
  RiFileExcel2Fill,
  RiFilePdf2Fill,
  RiFileLine,
  RiCloseLine,
} from "@remixicon/react";

type ZoneState = "default" | "hover" | "drop";
type ForcedState = "auto" | "default" | "hover" | "drop";

const FORCED_STATES: ForcedState[] = ["auto", "default", "hover", "drop"];

interface UploadedFile {
  id: string;
  name: string;
  size: string;
  type: "excel" | "pdf" | "other";
  progress: number;
  status: "loading" | "completed" | "failed";
}

function fileTypeFromName(name: string): UploadedFile["type"] {
  const lower = name.toLowerCase();
  if (lower.endsWith(".xls") || lower.endsWith(".xlsx")) return "excel";
  if (lower.endsWith(".pdf")) return "pdf";
  return "other";
}

function humanSize(bytes: number) {
  if (bytes < 1024) return `${bytes}B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)}MB`;
}

function FileIcon({ type, size = 18 }: { type: UploadedFile["type"]; size?: number }) {
  if (type === "excel") return <RiFileExcel2Fill size={size} color="#107C41" aria-hidden="true" />;
  if (type === "pdf") return <RiFilePdf2Fill size={size} color="#DC2626" aria-hidden="true" />;
  return <RiFileLine size={size} color="var(--color-gray-600)" aria-hidden="true" />;
}

function zoneStyle(state: ZoneState): CSSProperties {
  if (state === "drop") {
    return {
      background: "var(--color-green-50)",
      border: "1px dashed var(--color-green-600)",
    };
  }
  if (state === "hover") {
    return {
      background: "var(--color-background-2)",
      border: "1px dashed var(--color-gray-400)",
    };
  }
  return {
    background: "var(--color-surface)",
    border: "1px dashed var(--color-gray-400)",
  };
}

export function UploadDemo() {
  const [forcedState, setForcedState] = useState<ForcedState>("auto");
  const [isDragOver, setIsDragOver] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const state: ZoneState =
    forcedState !== "auto"
      ? (forcedState as ZoneState)
      : isDragOver
      ? "drop"
      : isHovered
      ? "hover"
      : "default";

  const acceptFiles = (selected: FileList | null) => {
    if (!selected) return;
    const next: UploadedFile[] = [];
    Array.from(selected).forEach((f, i) => {
      next.push({
        id: `${Date.now()}-${i}-${f.name}`,
        name: f.name,
        size: humanSize(f.size),
        type: fileTypeFromName(f.name),
        progress: 0,
        status: "loading",
      });
    });
    setFiles((prev) => [...prev, ...next]);
    next.forEach((file) => simulateUpload(file.id));
  };

  const simulateUpload = (id: string) => {
    let progress = 0;
    const tick = () => {
      progress = Math.min(100, progress + 10 + Math.random() * 10);
      const failed = Math.random() < 0.05 && progress > 30 && progress < 80;
      setFiles((prev) =>
        prev.map((f) => {
          if (f.id !== id) return f;
          if (failed)
            return { ...f, status: "failed", progress: Math.floor(progress) };
          if (progress >= 100)
            return { ...f, status: "completed", progress: 100 };
          return { ...f, progress: Math.floor(progress) };
        })
      );
      if (!failed && progress < 100) setTimeout(tick, 220);
    };
    setTimeout(tick, 300);
  };

  const onDragOver = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };
  const onDragLeave = () => setIsDragOver(false);
  const onDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    acceptFiles(e.dataTransfer.files);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <ControlGroup label="Force state">
          {FORCED_STATES.map((s) => (
            <Chip key={s} active={forcedState === s} onClick={() => setForcedState(s)}>
              {s}
            </Chip>
          ))}
        </ControlGroup>
        <ControlGroup label="Tip">
          <span className="text-xs text-[var(--color-text-muted)] leading-snug">
            Drop real files on the zone (or click to browse) to see the full upload lifecycle:
            Loading → Completed (or random Failed). Hover the zone to see the hover state.
          </span>
        </ControlGroup>
      </div>

      <div className="flex items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-12 min-h-[260px]">
        <label
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onDragOver={onDragOver}
          onDragEnter={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            padding: "32px 0",
            width: "min(495px, 100%)",
            borderRadius: 12,
            cursor: "pointer",
            transitionProperty: "background-color, border-color",
            transitionDuration: "150ms",
            ...zoneStyle(state),
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: 8,
              borderRadius: 12,
              background:
                state === "drop"
                  ? "var(--color-green-100)"
                  : "var(--color-gray-100)",
            }}
          >
            <RiUploadLine
              size={18}
              color={state === "drop" ? "var(--color-green-700)" : "var(--color-green-600)"}
              aria-hidden="true"
            />
          </span>
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 14,
              fontWeight: 500,
              color:
                state === "drop"
                  ? "var(--color-green-700)"
                  : "var(--color-gray-900)",
              lineHeight: 1.2,
            }}
          >
            {state === "drop" ? "Drop your files here" : "Drag and drop or Browse to Upload"}
          </span>
          {state !== "drop" && (
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: 12,
                fontWeight: 400,
                color: "var(--color-gray-600)",
                lineHeight: 1.4,
                textAlign: "center",
              }}
            >
              <strong style={{ fontWeight: 500 }}>Supported formats:</strong> .pdf, .xls, .xlsx
              {"   "}
              <strong style={{ fontWeight: 500 }}>Max:</strong> 5MB
            </span>
          )}
          <input
            ref={inputRef}
            type="file"
            multiple
            accept=".pdf,.xls,.xlsx"
            onChange={(e) => acceptFiles(e.target.files)}
            style={{
              position: "absolute",
              width: 1,
              height: 1,
              padding: 0,
              margin: -1,
              overflow: "hidden",
              clip: "rect(0,0,0,0)",
              border: 0,
            }}
          />
        </label>
      </div>

      {files.length > 0 && (
        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium text-[var(--color-text-secondary)]">
            Uploaded files ({files.length})
          </p>
          <div className="flex flex-col gap-2">
            {files.map((file) => (
              <FileLifecycleCard
                key={file.id}
                file={file}
                onRemove={() => setFiles((prev) => prev.filter((f) => f.id !== file.id))}
                onRetry={() => {
                  setFiles((prev) =>
                    prev.map((f) =>
                      f.id === file.id ? { ...f, status: "loading", progress: 0 } : f
                    )
                  );
                  simulateUpload(file.id);
                }}
              />
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">All states</p>
        <div className="flex flex-col gap-3">
          {(["default", "hover", "drop"] as const).map((s) => (
            <div key={s} className="flex flex-col gap-1">
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  padding: "32px 0",
                  width: "min(495px, 100%)",
                  borderRadius: 12,
                  ...zoneStyle(s),
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: 8,
                    borderRadius: 12,
                    background: s === "drop" ? "var(--color-green-100)" : "var(--color-gray-100)",
                  }}
                >
                  <RiUploadLine
                    size={18}
                    color={s === "drop" ? "var(--color-green-700)" : "var(--color-green-600)"}
                  />
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: 14,
                    fontWeight: 500,
                    color: s === "drop" ? "var(--color-green-700)" : "var(--color-gray-900)",
                  }}
                >
                  {s === "drop" ? "Drop your files here" : "Drag and drop or Browse to Upload"}
                </span>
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

function FileLifecycleCard({
  file,
  onRemove,
  onRetry,
}: {
  file: UploadedFile;
  onRemove: () => void;
  onRetry: () => void;
}) {
  if (file.status === "loading") {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
          padding: 16,
          width: "min(495px, 100%)",
          borderRadius: 12,
          background: "var(--color-surface)",
          border: "1px solid var(--color-gray-200)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ display: "inline-flex", padding: 8, borderRadius: 12, background: "var(--color-gray-100)" }}>
            <FileIcon type={file.type} />
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, fontWeight: 500, color: "var(--color-gray-900)", margin: 0, lineHeight: 1.2 }}>
              {file.name}
            </p>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: 10, fontWeight: 400, color: "var(--color-gray-600)", margin: 0, lineHeight: 1.2, marginTop: 2 }}>
              Size: {file.size}
            </p>
          </div>
          <CloseButton onClick={onRemove} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4 }}>
          <div style={{ flex: 1, height: 6, borderRadius: 9999, background: "var(--color-gray-100)" }}>
            <div
              style={{
                width: `${file.progress}%`,
                height: "100%",
                borderRadius: 9999,
                background: "var(--color-green-600)",
                transition: "width 200ms ease",
              }}
            />
          </div>
          <span style={{ fontFamily: "var(--font-sans)", fontSize: 10, color: "var(--color-gray-600)" }}>
            {file.progress}%
          </span>
        </div>
      </div>
    );
  }

  if (file.status === "failed") {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: 16,
          width: "min(495px, 100%)",
          borderRadius: 12,
          background: "var(--color-surface)",
          border: "1px solid var(--color-gray-200)",
        }}
      >
        <span style={{ display: "inline-flex", padding: 8, borderRadius: 12, background: "var(--color-red-50)" }}>
          <RiFileLine size={18} color="var(--color-red-600)" aria-hidden="true" />
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, fontWeight: 500, color: "var(--color-gray-900)", margin: 0, lineHeight: 1.2 }}>
            {file.name}
          </p>
          <p style={{ fontFamily: "var(--font-sans)", fontSize: 10, color: "var(--color-red-600)", margin: 0, lineHeight: 1.2, marginTop: 2 }}>
            Upload failed — try again
          </p>
        </div>
        <button
          type="button"
          onClick={onRetry}
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 12,
            fontWeight: 500,
            color: "var(--color-green-600)",
            background: "transparent",
            border: 0,
            cursor: "pointer",
          }}
        >
          Retry
        </button>
        <CloseButton onClick={onRemove} />
      </div>
    );
  }

  // completed
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: 16,
        width: "min(495px, 100%)",
        borderRadius: 12,
        background: "var(--color-surface)",
        border: "1px solid var(--color-gray-200)",
      }}
    >
      <span style={{ display: "inline-flex", padding: 8, borderRadius: 12, background: "var(--color-gray-100)" }}>
        <FileIcon type={file.type} />
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 12, fontWeight: 500, color: "var(--color-gray-900)", margin: 0, lineHeight: 1.2 }}>
          {file.name}
        </p>
        <p style={{ fontFamily: "var(--font-sans)", fontSize: 10, color: "var(--color-gray-600)", margin: 0, lineHeight: 1.2, marginTop: 2 }}>
          Size: {file.size}
        </p>
      </div>
      <CloseButton onClick={onRemove} />
    </div>
  );
}

function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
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
      aria-label="Remove file"
    >
      <RiCloseLine size={14} />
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
