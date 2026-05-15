"use client";

import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneLight, oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useTheme } from "next-themes";
import { Copy, Check } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language?: "html" | "tsx" | "css" | "javascript";
  label?: string;
}

export function CodeBlock({ code, language = "html", label }: CodeBlockProps) {
  const { resolvedTheme } = useTheme();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard write may fail in restricted contexts — fail silently
    }
  };

  return (
    <div className="rounded-xl border border-[var(--color-border)] overflow-hidden bg-[var(--color-surface-elevated)]">
      <div className="flex items-center justify-between px-4 py-2 bg-[var(--color-surface-elevated)] border-b border-[var(--color-border)]">
        <span className="text-xs font-mono text-[var(--color-text-muted)]">{label ?? language}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
        >
          {copied ? (
            <>
              <Check size={12} /> Copied
            </>
          ) : (
            <>
              <Copy size={12} /> Copy
            </>
          )}
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={resolvedTheme === "dark" ? oneDark : oneLight}
        customStyle={{ margin: 0, borderRadius: 0, fontSize: "13px", background: "transparent" }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}
