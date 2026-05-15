"use client";

import { useState } from "react";
import {
  RiInformationLine,
  RiQuestionLine,
  RiSettings4Line,
  RiDeleteBin7Line,
} from "@remixicon/react";
import { Tooltip, type TooltipSide } from "@/components/ds/Tooltip";
import { Button } from "@/components/ds/Button";

const SIDES: TooltipSide[] = ["top", "bottom", "left", "right"];

export function TooltipDemo() {
  const [side, setSide] = useState<TooltipSide>("top");
  const [content, setContent] = useState("Tooltip message");
  const [forceOpen, setForceOpen] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <ControlGroup label="Side">
          {SIDES.map((s) => (
            <Chip key={s} active={side === s} onClick={() => setSide(s)}>
              {s}
            </Chip>
          ))}
        </ControlGroup>
        <ControlGroup label="Force open">
          <Chip active={forceOpen} onClick={() => setForceOpen((v) => !v)}>
            {forceOpen ? "On (inspect)" : "Off (hover to reveal)"}
          </Chip>
        </ControlGroup>
        <div className="flex flex-col gap-2 sm:col-span-2">
          <span className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
            Message
          </span>
          <input
            type="text"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-brand-primary)] focus:border-2 transition"
          />
        </div>
        <ControlGroup label="Tip">
          <span className="text-xs text-[var(--color-text-muted)] leading-snug">
            Hover or tab to the buttons below to reveal the tooltip. Use <em>Force open</em> to
            keep all tooltips visible while inspecting placements.
          </span>
        </ControlGroup>
      </div>

      <div className="flex items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-20 min-h-[260px]">
        <Tooltip content={content} side={side} open={forceOpen || undefined}>
          <Button variant="outlined" intent="secondary" size="md">
            Hover me
          </Button>
        </Tooltip>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">All sides</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-12 p-16 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] place-items-center">
          {SIDES.map((s) => (
            <div key={s} className="flex flex-col items-center gap-3">
              <Tooltip content={content} side={s} open={forceOpen || undefined}>
                <Button variant="outlined" intent="secondary" size="sm">
                  {s}
                </Button>
              </Tooltip>
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {s}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          Triggers — icon buttons
        </p>
        <div className="flex flex-wrap items-center gap-6 p-12 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] justify-center">
          <IconTooltip label="More info" side={side}>
            <RiInformationLine size={18} />
          </IconTooltip>
          <IconTooltip label="Help" side={side}>
            <RiQuestionLine size={18} />
          </IconTooltip>
          <IconTooltip label="Settings" side={side}>
            <RiSettings4Line size={18} />
          </IconTooltip>
          <IconTooltip label="Delete project" side={side}>
            <RiDeleteBin7Line size={18} />
          </IconTooltip>
        </div>
      </div>
    </div>
  );
}

function IconTooltip({
  label,
  side,
  children,
}: {
  label: string;
  side: TooltipSide;
  children: React.ReactNode;
}) {
  return (
    <Tooltip content={label} side={side}>
      <button
        type="button"
        aria-label={label}
        className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-transparent text-[var(--color-gray-700)] hover:bg-[var(--color-gray-100)] hover:text-[var(--color-gray-900)] transition-colors"
      >
        {children}
      </button>
    </Tooltip>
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
