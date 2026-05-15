"use client";

import { useState, useEffect, type ReactNode } from "react";
import { RiMenuLine, RiCloseLine } from "@remixicon/react";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";

export function Shell({ children }: { children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  return (
    <div className="flex min-h-screen relative">
      {/* Sidebar — always-rendered, becomes off-canvas drawer on mobile */}
      <div
        className={`
          fixed inset-y-0 left-0 z-40 w-64
          transform transition-transform duration-200 ease-out
          md:static md:translate-x-0 md:z-auto
          ${drawerOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <Sidebar onNavigate={() => setDrawerOpen(false)} mobileCloseButton={drawerOpen ? (
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close menu"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-gray-100)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            <RiCloseLine size={18} aria-hidden="true" />
          </button>
        ) : null} />
      </div>

      {/* Backdrop */}
      {drawerOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setDrawerOpen(false)}
          className="md:hidden fixed inset-0 z-30 bg-black/40"
        />
      )}

      {/* Main column */}
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          mobileMenuButton={
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-gray-100)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              <RiMenuLine size={18} aria-hidden="true" />
            </button>
          }
        />
        <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6 sm:py-8 lg:py-12 max-w-5xl min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
