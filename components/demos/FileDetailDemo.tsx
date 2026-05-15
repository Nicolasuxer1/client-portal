"use client";

import { useState, useRef, type DragEvent } from "react";
import {
  RiUploadCloud2Line,
  RiUploadLine,
  RiCloseLine,
  RiDeleteBin7Line,
  RiRefreshLine,
  RiFileExcel2Fill,
  RiFilePdf2Fill,
  RiFileLine,
} from "@remixicon/react";

type FileStatus = "loading" | "completed" | "failed";
type FileType = "excel" | "pdf" | "other";

interface UploadFile {
  id: string;
  name: string;
  size: string;
  type: FileType;
  status: FileStatus;
  progress: number;
}

function fileTypeFromName(name: string): FileType {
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

function FileIcon({ type, size = 18 }: { type: FileType; size?: number }) {
  if (type === "excel") return <RiFileExcel2Fill size={size} color="#107C41" aria-hidden="true" />;
  if (type === "pdf") return <RiFilePdf2Fill size={size} color="#DC2626" aria-hidden="true" />;
  return <RiFileLine size={size} color="var(--color-gray-600)" aria-hidden="true" />;
}

const INITIAL_FILES: UploadFile[] = [
  {
    id: "1",
    name: "QT-APR-001.xls",
    size: "7MB",
    type: "excel",
    status: "loading",
    progress: 65,
  },
  {
    id: "2",
    name: "QT-APR-002.xls",
    size: "4MB",
    type: "excel",
    status: "failed",
    progress: 0,
  },
];

export function FileDetailDemo() {
  const [open, setOpen] = useState(true);
  const [files, setFiles] = useState<UploadFile[]>(INITIAL_FILES);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isZoneHovered, setIsZoneHovered] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const zoneState = isDragOver ? "drop" : isZoneHovered ? "hover" : "default";

  const acceptFiles = (selected: FileList | null) => {
    if (!selected) return;
    const next: UploadFile[] = Array.from(selected).map((f, i) => ({
      id: `${Date.now()}-${i}`,
      name: f.name,
      size: humanSize(f.size),
      type: fileTypeFromName(f.name),
      status: "loading",
      progress: 0,
    }));
    setFiles((prev) => [...prev, ...next]);
    next.forEach((file) => simulateUpload(file.id));
  };

  const simulateUpload = (id: string) => {
    let progress = 0;
    const tick = () => {
      progress = Math.min(100, progress + 12 + Math.random() * 8);
      const fail = Math.random() < 0.04 && progress > 30 && progress < 80;
      setFiles((prev) =>
        prev.map((f) => {
          if (f.id !== id) return f;
          if (fail)
            return { ...f, status: "failed", progress: Math.floor(progress) };
          if (progress >= 100)
            return { ...f, status: "completed", progress: 100 };
          return { ...f, progress: Math.floor(progress) };
        })
      );
      if (!fail && progress < 100) setTimeout(tick, 220);
    };
    setTimeout(tick, 300);
  };

  const retryFile = (id: string) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, status: "loading", progress: 0 } : f))
    );
    simulateUpload(id);
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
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

  if (!open) {
    return (
      <div className="flex flex-col items-center gap-3">
        <p className="text-sm text-[var(--color-text-secondary)]">Panel dismissed.</p>
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            setFiles(INITIAL_FILES);
          }}
          className="px-3 py-2 text-xs font-medium text-white bg-[var(--color-brand-primary)] rounded-lg"
        >
          Reopen
        </button>
      </div>
    );
  }

  const zoneStyle =
    zoneState === "drop"
      ? { background: "var(--color-green-50)", borderColor: "var(--color-green-600)" }
      : zoneState === "hover"
      ? { background: "var(--color-background-2)", borderColor: "var(--color-gray-400)" }
      : { background: "var(--color-surface)", borderColor: "var(--color-gray-400)" };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-8">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
            padding: 20,
            width: "min(400px, 100%)",
            background: "var(--color-surface)",
            border: "1px solid var(--color-gray-200)",
            borderRadius: 16,
            fontFamily: "var(--font-sans)",
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: 8,
                borderRadius: 12,
                background: "var(--color-gray-100)",
              }}
            >
              <RiUploadCloud2Line size={18} color="var(--color-gray-700)" aria-hidden="true" />
            </span>
            <span
              style={{
                flex: 1,
                fontSize: 12,
                fontWeight: 500,
                color: "var(--color-gray-900)",
                lineHeight: 1.2,
              }}
            >
              Upload a file
            </span>
            <CloseButton onClick={() => setOpen(false)} />
          </div>

          {/* Upload zone */}
          <label
            onMouseEnter={() => setIsZoneHovered(true)}
            onMouseLeave={() => setIsZoneHovered(false)}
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
              borderRadius: 12,
              borderWidth: 1,
              borderStyle: "dashed",
              cursor: "pointer",
              transitionProperty: "background-color, border-color",
              transitionDuration: "150ms",
              ...zoneStyle,
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: 8,
                borderRadius: 12,
                background: zoneState === "drop" ? "var(--color-green-100)" : "var(--color-gray-100)",
              }}
            >
              <RiUploadLine
                size={18}
                color={zoneState === "drop" ? "var(--color-green-700)" : "var(--color-green-600)"}
                aria-hidden="true"
              />
            </span>
            <span
              style={{
                fontSize: 14,
                fontWeight: 500,
                color: zoneState === "drop" ? "var(--color-green-700)" : "var(--color-gray-900)",
                lineHeight: 1.2,
              }}
            >
              {zoneState === "drop" ? "Drop your files here" : "Drag and drop or Browse to Upload"}
            </span>
            {zoneState !== "drop" && (
              <span
                style={{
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

          {/* File cards */}
          {files.map((file) =>
            file.status === "loading" ? (
              <LoadingCard key={file.id} file={file} onRemove={() => removeFile(file.id)} />
            ) : file.status === "failed" ? (
              <FailedCard
                key={file.id}
                file={file}
                onRetry={() => retryFile(file.id)}
                onRemove={() => removeFile(file.id)}
              />
            ) : (
              <CompletedCard key={file.id} file={file} onRemove={() => removeFile(file.id)} />
            )
          )}

          {/* Footer */}
          <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 8 }}>
            <button
              type="button"
              onClick={() => {
                setFiles([]);
                setOpen(false);
              }}
              style={{
                padding: "8px 12px",
                background: "transparent",
                border: "1px solid var(--color-secondary-300)",
                borderRadius: 8,
                fontFamily: "var(--font-sans)",
                fontSize: 12,
                fontWeight: 500,
                color: "var(--color-secondary-600)",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                setFiles((prev) =>
                  prev.map((f) =>
                    f.status === "loading" ? { ...f, status: "completed", progress: 100 } : f
                  )
                );
              }}
              style={{
                padding: "8px 12px",
                background: "var(--color-green-600)",
                border: "1px solid transparent",
                borderRadius: 8,
                fontFamily: "var(--font-sans)",
                fontSize: 12,
                fontWeight: 500,
                color: "#FFFFFF",
                cursor: "pointer",
                transitionProperty: "background-color",
                transitionDuration: "150ms",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-green-700)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--color-green-600)")}
            >
              Upload files
            </button>
          </div>
        </div>
      </div>

      <p className="text-xs text-[var(--color-text-muted)] leading-snug max-w-[600px]">
        The composite is fully interactive. Drop real files into the zone or click to browse. Use{" "}
        <em>Retry</em> on the failed card to restart the upload, the close icon on a card to remove
        it, the panel <em>X</em> to dismiss, and <em>Upload files</em> to mark all loading files
        complete.
      </p>
    </div>
  );
}

function LoadingCard({ file, onRemove }: { file: UploadFile; onRemove: () => void }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
        padding: 16,
        borderRadius: 12,
        background: "var(--color-surface)",
        border: "1px solid var(--color-gray-200)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <IconBox type={file.type} />
        <Details name={file.name} sub={`Size: ${file.size}`} />
        <CloseButton onClick={onRemove} />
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
              width: `${file.progress}%`,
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
          {file.progress}%
        </span>
      </div>
    </div>
  );
}

function FailedCard({
  file,
  onRetry,
  onRemove,
}: {
  file: UploadFile;
  onRetry: () => void;
  onRemove: () => void;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: 16,
        borderRadius: 12,
        background: "var(--color-surface)",
        border: "1px solid var(--color-gray-200)",
      }}
    >
      <IconBox type={file.type} />
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }}>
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
          {file.name}
        </p>
        <p
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: 10,
            color: "var(--color-gray-600)",
            margin: 0,
            lineHeight: 1.2,
          }}
        >
          Size: {file.size}
        </p>
        <span
          style={{
            alignSelf: "flex-start",
            display: "inline-flex",
            alignItems: "center",
            padding: "2px 8px",
            height: 20,
            borderRadius: 4,
            background: "var(--color-red-100)",
            color: "var(--color-red-900)",
            fontFamily: "var(--font-sans)",
            fontSize: 10,
            fontWeight: 500,
            letterSpacing: "0.02em",
            lineHeight: 1.2,
          }}
        >
          FAILED
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        <GhostIconButton onClick={onRetry} aria-label="Retry upload">
          <RiRefreshLine size={14} />
        </GhostIconButton>
        <GhostIconButton onClick={onRemove} aria-label="Delete file">
          <RiDeleteBin7Line size={14} />
        </GhostIconButton>
      </div>
    </div>
  );
}

function CompletedCard({ file, onRemove }: { file: UploadFile; onRemove: () => void }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: 16,
        borderRadius: 12,
        background: "var(--color-surface)",
        border: "1px solid var(--color-gray-200)",
      }}
    >
      <IconBox type={file.type} />
      <Details name={file.name} sub={`Size: ${file.size}`} />
      <CloseButton onClick={onRemove} />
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

function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <GhostIconButton onClick={onClick} aria-label="Close">
      <RiCloseLine size={14} />
    </GhostIconButton>
  );
}

function GhostIconButton({
  onClick,
  children,
  "aria-label": ariaLabel,
}: {
  onClick: () => void;
  children: React.ReactNode;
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
        color: "var(--color-secondary-600)",
        transitionProperty: "background-color, color",
        transitionDuration: "150ms",
        flexShrink: 0,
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
      {children}
    </button>
  );
}
