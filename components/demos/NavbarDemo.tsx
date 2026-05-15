"use client";

import { useState, type ReactNode } from "react";
import {
  RiArrowDownSLine,
  RiSearchLine,
  RiMoonLine,
  RiHeart3Line,
  RiUser3Line,
  RiNotification3Line,
  RiMenuLine,
  RiTranslate2,
} from "@remixicon/react";
import { Button } from "@/components/ds/Button";

type Variant = "default" | "signed-in";

const VARIANTS: Variant[] = ["default", "signed-in"];

export function NavbarDemo() {
  const [variant, setVariant] = useState<Variant>("default");
  const [showLogo, setShowLogo] = useState(true);
  const [showPrimaryButton, setShowPrimaryButton] = useState(true);
  const [showThemeButton, setShowThemeButton] = useState(true);
  const [showWishList, setShowWishList] = useState(true);
  const [showBadges, setShowBadges] = useState(true);
  const [showLanguage, setShowLanguage] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
        <ControlGroup label="Variant">
          {VARIANTS.map((v) => (
            <Chip key={v} active={variant === v} onClick={() => setVariant(v)}>
              {v === "default" ? "Default (guest)" : "Sign in (authenticated)"}
            </Chip>
          ))}
        </ControlGroup>
        <ControlGroup label="Visibility toggles">
          <Chip active={showLogo} onClick={() => setShowLogo((v) => !v)}>
            Logo
          </Chip>
          <Chip active={showPrimaryButton} onClick={() => setShowPrimaryButton((v) => !v)}>
            Book a demo
          </Chip>
          <Chip active={showThemeButton} onClick={() => setShowThemeButton((v) => !v)}>
            Theme
          </Chip>
          <Chip active={showWishList} onClick={() => setShowWishList((v) => !v)}>
            Wish list
          </Chip>
          <Chip active={showBadges} onClick={() => setShowBadges((v) => !v)}>
            Badges
          </Chip>
          <Chip active={showLanguage} onClick={() => setShowLanguage((v) => !v)}>
            Language
          </Chip>
        </ControlGroup>
        <ControlGroup label="Tip">
          <span className="text-xs text-[var(--color-text-muted)] leading-snug">
            The navbar is 1440 × 90 in the Figma source. The preview below scales horizontally to
            the docs container, but every inner spacing, button height, and badge offset matches
            the spec.
          </span>
        </ControlGroup>
      </div>

      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] overflow-x-auto">
        <Navbar
          variant={variant}
          showLogo={showLogo}
          showPrimaryButton={showPrimaryButton}
          showThemeButton={showThemeButton}
          showWishList={showWishList}
          showBadges={showBadges}
          showLanguage={showLanguage}
        />
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">All variants</p>
        <div className="flex flex-col gap-4 p-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)]">
          {VARIANTS.map((v) => (
            <div key={v} className="flex flex-col gap-1">
              <div className="rounded-lg overflow-hidden border border-[var(--color-gray-200)]">
                <Navbar
                  variant={v}
                  showLogo
                  showPrimaryButton
                  showThemeButton
                  showWishList
                  showBadges
                  showLanguage={false}
                />
              </div>
              <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)]">
                {v === "default" ? "Default (guest)" : "Sign in (authenticated)"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface NavbarProps {
  variant: Variant;
  showLogo: boolean;
  showPrimaryButton: boolean;
  showThemeButton: boolean;
  showWishList: boolean;
  showBadges: boolean;
  showLanguage: boolean;
}

function Navbar({
  variant,
  showLogo,
  showPrimaryButton,
  showThemeButton,
  showWishList,
  showBadges,
  showLanguage,
}: NavbarProps) {
  return (
    <header
      style={{
        background: "var(--color-surface)",
        borderBottom: "1px solid var(--color-gray-200)",
        height: 90,
        width: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "100%",
          padding: "0 20px",
          gap: 24,
        }}
      >
        {/* Left cluster */}
        <div style={{ display: "flex", alignItems: "center", gap: 24, minWidth: 0 }}>
          {variant === "signed-in" ? (
            <div
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: 200 }}
            >
              {showLogo && <GreenspecLogo />}
              <IconButton aria-label="Toggle sidebar">
                <RiMenuLine size={20} />
              </IconButton>
            </div>
          ) : (
            showLogo && <GreenspecLogo />
          )}
          <nav style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <Button
              variant="ghost"
              intent="secondary"
              size="lg"
              trailingIcon={<RiArrowDownSLine size={20} aria-hidden="true" />}
            >
              Products
            </Button>
            <Button
              variant="ghost"
              intent="secondary"
              size="lg"
              trailingIcon={<RiArrowDownSLine size={20} aria-hidden="true" />}
            >
              Solutions
            </Button>
          </nav>
        </div>

        {/* Right cluster */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 4, position: "relative" }}>
            <IconButton aria-label="Search">
              <RiSearchLine size={20} />
            </IconButton>
            {showWishList && (
              <span style={{ position: "relative", display: "inline-flex" }}>
                <IconButton aria-label="Wish list">
                  <RiHeart3Line size={20} />
                </IconButton>
                {showBadges && <BadgeDot />}
              </span>
            )}
            {variant === "signed-in" && (
              <span style={{ position: "relative", display: "inline-flex" }}>
                <IconButton aria-label="Notifications">
                  <RiNotification3Line size={20} />
                </IconButton>
                {showBadges && <BadgeDot />}
              </span>
            )}
            {showThemeButton && (
              <IconButton aria-label="Toggle theme">
                <RiMoonLine size={20} />
              </IconButton>
            )}
            {showLanguage && (
              <IconButton aria-label="Language">
                <RiTranslate2 size={20} />
              </IconButton>
            )}
          </div>
          {variant === "default" && (
            <Button
              variant="outlined"
              intent="secondary"
              size="lg"
              leadingIcon={<RiUser3Line size={20} aria-hidden="true" />}
            >
              Sign in
            </Button>
          )}
          {showPrimaryButton && (
            <Button variant="filled" intent="primary" size="lg">
              Book a demo
            </Button>
          )}
          {variant === "signed-in" && <ProfileAvatar initials="NV" />}
        </div>
      </div>
    </header>
  );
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
        fontSize: 20,
        color: "#2DAB66",
        letterSpacing: "-0.01em",
        lineHeight: 1,
      }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3c5 0 9 4 9 9 0 4.5-3.5 8.5-8 9-1-3-1-6 0-9 1-3 4-6 8-7-3 .5-6 2.5-8 5-2 2.5-3 5.5-3 9 0-5 4-9 9-9"
          fill="#2DAB66"
        />
      </svg>
      Greenspec
    </span>
  );
}

function IconButton({
  children,
  "aria-label": ariaLabel,
}: {
  children: ReactNode;
  "aria-label": string;
}) {
  return (
    <Button
      variant="ghost"
      intent="secondary"
      size="lg"
      aria-label={ariaLabel}
      style={{ width: 40, padding: 12 }}
    >
      {children}
    </Button>
  );
}

function BadgeDot() {
  return (
    <span
      aria-hidden="true"
      style={{
        position: "absolute",
        top: 4,
        right: 4,
        width: 10,
        height: 10,
        borderRadius: 9999,
        background: "var(--color-red-600)",
        border: "2px solid var(--color-surface)",
        pointerEvents: "none",
      }}
    />
  );
}

function ProfileAvatar({ initials }: { initials: string }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 40,
        height: 40,
        borderRadius: 9999,
        background: "var(--color-green-50)",
        color: "var(--color-green-700)",
        fontFamily: "var(--font-sans)",
        fontSize: 12,
        fontWeight: 600,
      }}
    >
      {initials}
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
