"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  RiAddLine,
  RiArrowRightLine,
  RiArrowLeftLine,
  RiSearchLine,
  RiNotification3Line,
  RiMoonLine,
  RiDashboardLine,
  RiFolder4Line,
  RiFileList3Line,
  RiTeamLine,
  RiSettings4Line,
  RiArrowRightUpLine,
  RiTruckLine,
  RiDeleteBin6Line,
  RiSidebarFoldLine,
  RiSidebarUnfoldLine,
  RiMenuLine,
  RiCloseLine,
  RiComputerLine,
  RiSmartphoneLine,
  RiShoppingCart2Line,
} from "@remixicon/react";
import { Button } from "@/components/ds/Button";
import { StatusBadge, type StatusBadgeVariant } from "@/components/ds/StatusBadge";

type Accent = "blue" | "yellow" | "green" | "red";

const STATS: Array<{ label: string; value: string; accent: Accent }> = [
  { label: "Awaiting Response", value: "1", accent: "blue" },
  { label: "Quotes Pending Decision", value: "10", accent: "yellow" },
  { label: "Active Orders", value: "4", accent: "green" },
  { label: "Amount Due", value: "€4,100", accent: "green" },
  { label: "Overdue Balance", value: "€2,000", accent: "red" },
];

const ACCENT_BG: Record<Accent, string> = {
  blue: "var(--color-blue-50)",
  yellow: "var(--color-yellow-50)",
  green: "var(--color-green-50)",
  red: "var(--color-red-50)",
};

const ACCENT_DOT: Record<Accent, string> = {
  blue: "var(--color-blue-600)",
  yellow: "var(--color-yellow-600)",
  green: "var(--color-green-600)",
  red: "var(--color-red-600)",
};

interface Cart {
  id: string;
  name: string;
  itemCount: number;
  date: string;
  products: string[];
  /** Number of additional products shown as "+N" tag */
  overflow?: number;
}

const CARTS: Cart[] = [
  {
    id: "1",
    name: "Project-01",
    itemCount: 4,
    date: "2026-04-28",
    products: ["AFP I/O Module 8-ch", "GSC06 Controller"],
    overflow: 2,
  },
  {
    id: "2",
    name: "Atrium Retrofit",
    itemCount: 7,
    date: "2026-04-22",
    products: ["Turbine M12", "Sensor pack"],
    overflow: 5,
  },
  {
    id: "3",
    name: "Lakeshore Hydro",
    itemCount: 12,
    date: "2026-04-12",
    products: ["Pump 220V", "Controller GS04", "Cabling"],
    overflow: 9,
  },
];

const SIDEBAR_ITEMS = [
  { key: "overview", icon: <RiDashboardLine size={20} />, label: "Overview" },
  { key: "carts", icon: <RiFolder4Line size={20} />, label: "Carts" },
  { key: "quotes", icon: <RiFileList3Line size={20} />, label: "Quotes", badge: true },
  { key: "distributors", icon: <RiTeamLine size={20} />, label: "Distributors" },
  { key: "settings", icon: <RiSettings4Line size={20} />, label: "Settings" },
];

interface QuoteRow {
  id: string;
  invoice: string;
  status: "approved" | "pending" | "sent" | "rejected";
  urgency: "high" | "normal" | "low";
  amount: string;
  due: string;
}

const QUOTE_ROWS: QuoteRow[] = [
  { id: "1", invoice: "QT-2026-014", status: "pending", urgency: "high", amount: "€1,250", due: "Apr 18" },
  { id: "2", invoice: "QT-2026-012", status: "approved", urgency: "normal", amount: "€4,820", due: "Apr 14" },
  { id: "3", invoice: "QT-2026-011", status: "pending", urgency: "high", amount: "€2,100", due: "Apr 12" },
  { id: "4", invoice: "QT-2026-009", status: "sent", urgency: "normal", amount: "€560", due: "Apr 09" },
  { id: "5", invoice: "QT-2026-007", status: "rejected", urgency: "low", amount: "€3,400", due: "Apr 04" },
  { id: "6", invoice: "QT-2026-005", status: "approved", urgency: "normal", amount: "€1,900", due: "Apr 01" },
];

interface OrderRow {
  id: string;
  invoice: string;
  status: "delivered" | "shipped" | "processing";
  urgency: "high" | "normal" | "low";
  amount: string;
}

const ORDER_ROWS: OrderRow[] = [
  { id: "1", invoice: "ORD-2026-018", status: "shipped", urgency: "high", amount: "€8,450" },
  { id: "2", invoice: "ORD-2026-017", status: "processing", urgency: "normal", amount: "€1,200" },
  { id: "3", invoice: "ORD-2026-015", status: "delivered", urgency: "low", amount: "€12,300" },
];

type Viewport = "desktop" | "mobile";

export default function DashboardDemo() {
  const [active, setActive] = useState("carts");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const isMobile = viewport === "mobile";

  // Reset sidebar/drawer state when switching modes so the layout starts clean.
  const switchViewport = (next: Viewport) => {
    if (next === viewport) return;
    setViewport(next);
    setSidebarOpen(false);
    setMobileDrawerOpen(false);
  };

  return (
    <div
      // Bleed out of the docs main padding/max-width so the dashboard breathes.
      // On mobile the sidebar is off-canvas, so the dashboard owns the full viewport.
      className="-mx-4 -my-6 sm:-mx-6 sm:-my-8 lg:-mx-10 lg:-my-12 lg:w-[calc(100vw-16rem)] flex flex-col bg-[var(--color-background-2)] min-h-[calc(100vh-65px)]"
    >
      {/* Demo banner */}
      <div className="flex items-center justify-between gap-3 px-5 py-2 text-xs text-[var(--color-text-muted)] bg-[var(--color-surface)] border-b border-[var(--color-gray-200)]">
        <span className="hidden sm:inline">
          Demo screen — composed from <code>components/ds/*</code> and the demo primitives in this
          docs site.
        </span>
        <div className="flex items-center gap-3 ml-auto">
          <ViewportToggle value={viewport} onChange={switchViewport} />
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-[var(--color-brand-primary)] hover:underline"
          >
            <RiArrowLeftLine size={14} /> Back to docs
          </Link>
        </div>
      </div>

      {/* Frame wrapper */}
      <div
        className={
          isMobile
            ? "flex-1 flex justify-center items-start py-10 px-4 bg-[var(--color-gray-100)]"
            : "flex-1 flex flex-col"
        }
      >
        <div
          className={isMobile ? "flex flex-col bg-[var(--color-surface)] overflow-hidden" : "flex-1 flex flex-col"}
          style={
            isMobile
              ? {
                  width: 414,
                  maxWidth: "100%",
                  borderRadius: 28,
                  border: "1px solid var(--color-gray-200)",
                  boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
                  position: "relative",
                  minHeight: 780,
                }
              : undefined
          }
        >
          {/* Navbar */}
          {isMobile ? (
            <MobileNavbar
              onMenuClick={() => setMobileDrawerOpen(true)}
            />
          ) : (
            <header
              style={{ height: 64, background: "var(--color-surface)", borderBottom: "1px solid var(--color-gray-200)" }}
              className="flex items-center justify-between px-5"
            >
              <div className="flex items-center gap-3">
                {sidebarOpen && <GreenspecLogo />}
                <SidebarToggleButton
                  open={sidebarOpen}
                  onClick={() => setSidebarOpen((v) => !v)}
                />
              </div>
              <div className="flex items-center gap-2">
                <IconButton aria-label="Search">
                  <RiSearchLine size={18} />
                </IconButton>
                <NotificationButton />
                <IconButton aria-label="Theme">
                  <RiMoonLine size={18} />
                </IconButton>
                <Button variant="filled" intent="primary" size="md">
                  Book a demo
                </Button>
              </div>
            </header>
          )}

          {/* Body */}
          <div
            className="flex flex-1"
            style={isMobile ? { position: "relative" } : undefined}
          >
            {!isMobile && (
              <aside
                style={{
                  width: sidebarOpen ? 240 : 64,
                  background: "var(--color-surface)",
                  borderRight: "1px solid var(--color-gray-200)",
                  transition: "width 200ms ease",
                  flexShrink: 0,
                }}
                className="flex flex-col"
              >
                <nav className="flex flex-col gap-1 p-3 flex-1">
                  {SIDEBAR_ITEMS.map((item) => (
                    <SidebarIcon
                      key={item.key}
                      item={item}
                      active={active === item.key}
                      showLabel={sidebarOpen}
                      onClick={() => setActive(item.key)}
                    />
                  ))}
                </nav>
                <div className="border-t border-[var(--color-gray-200)] p-3">
                  <ProfileCard expanded={sidebarOpen} initials="NV" name="Nicolás Vargas" email="nicolas.vargas@company.com" />
                </div>
              </aside>
            )}

            {isMobile && (
              <MobileDrawer
                open={mobileDrawerOpen}
                onClose={() => setMobileDrawerOpen(false)}
                active={active}
                onSelect={(key) => {
                  setActive(key);
                  setMobileDrawerOpen(false);
                }}
              />
            )}

            {/* Main content */}
            <main
              className={
                isMobile
                  ? "flex-1 px-4 py-5 flex flex-col gap-5 min-w-0"
                  : "flex-1 px-5 py-8 flex flex-col gap-6 min-w-0"
              }
            >
          {/* Title row */}
          <div
            className="flex items-center justify-between gap-3"
            style={isMobile ? { flexWrap: "wrap" } : undefined}
          >
            <div className="px-2 flex flex-col">
              <h1
                className="font-semibold text-[var(--color-gray-900)]"
                style={{ fontSize: isMobile ? 20 : 24 }}
              >
                My Carts
              </h1>
              <p className="text-xs text-[var(--color-gray-600)]">
                Organize your pending products into quote requests.
              </p>
            </div>
            <Button
              variant="filled"
              intent="primary"
              size={isMobile ? "sm" : "md"}
              leadingIcon={<RiAddLine size={14} aria-hidden="true" />}
            >
              New cart
            </Button>
          </div>

          {/* Stats cards */}
          <div
            className={
              isMobile
                ? "grid gap-3"
                : "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
            }
            style={isMobile ? { gridTemplateColumns: "1fr 1fr" } : undefined}
          >
            {STATS.map((s) => (
              <StatCard key={s.label} stat={s} />
            ))}
          </div>

          {/* Recent Quotes + Recent Orders */}
          <div className={isMobile ? "flex flex-col gap-4" : "flex flex-col xl:flex-row gap-6"}>
            <section
              className="flex flex-col gap-3 p-5 rounded-2xl border border-[var(--color-gray-200)] bg-[var(--color-surface)] flex-1"
              style={{ minWidth: 0 }}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-[var(--color-gray-900)]">Recent Quotes</h2>
                <Button
                  variant="ghost"
                  intent="secondary"
                  size="sm"
                  trailingIcon={<RiArrowRightLine size={14} aria-hidden="true" />}
                >
                  View all
                </Button>
              </div>
              <DataTable
                columns={[
                  { label: "Invoice", width: "minmax(120px, 1.4fr)" },
                  { label: "Status", width: "minmax(110px, 1fr)" },
                  { label: "Amount", width: "minmax(90px, 1fr)", align: "right" },
                  { label: "Due", width: "minmax(80px, 1fr)" },
                ]}
                rows={QUOTE_ROWS.map((row) => [
                  <PrimaryCell key="i">{row.invoice}</PrimaryCell>,
                  <StatusTag key="s" status={row.status} />,
                  <RightCell key="a">{row.amount}</RightCell>,
                  <SecondaryCell key="d">{row.due}</SecondaryCell>,
                ])}
              />
            </section>

            <section
              className="flex flex-col gap-3 p-5 rounded-2xl border border-[var(--color-gray-200)] bg-[var(--color-surface)] xl:w-[420px]"
              style={{ minWidth: 0 }}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-[var(--color-gray-900)]">Recent Orders</h2>
                <Button
                  variant="ghost"
                  intent="secondary"
                  size="sm"
                  trailingIcon={<RiArrowRightLine size={14} aria-hidden="true" />}
                >
                  View all
                </Button>
              </div>
              <DataTable
                columns={[
                  { label: "Invoice", width: "minmax(120px, 1.4fr)" },
                  { label: "Status", width: "minmax(110px, 1fr)" },
                  { label: "Amount", width: "minmax(90px, 1fr)", align: "right" },
                ]}
                rows={ORDER_ROWS.map((row) => [
                  <PrimaryCell key="i">{row.invoice}</PrimaryCell>,
                  <OrderStatusTag key="s" status={row.status} />,
                  <RightCell key="a">{row.amount}</RightCell>,
                ])}
              />
            </section>
          </div>

          {/* My Carts section */}
          <section
            className={
              isMobile
                ? "flex flex-col gap-3 p-4 rounded-2xl border border-[var(--color-gray-200)] bg-[var(--color-surface)]"
                : "flex flex-col gap-3 p-5 rounded-2xl border border-[var(--color-gray-200)] bg-[var(--color-surface)]"
            }
          >
            <div className="flex items-center gap-2">
              <div className="flex-1 flex items-center gap-2 min-w-0">
                <h2 className="text-base font-semibold text-[var(--color-gray-900)]">My Carts</h2>
                <Tag color="yellow">GOLD 15%</Tag>
              </div>
              {!isMobile && (
                <Button
                  variant="outlined"
                  intent="secondary"
                  size="sm"
                  leadingIcon={<RiAddLine size={14} aria-hidden="true" />}
                >
                  New cart
                </Button>
              )}
              <Button
                variant="ghost"
                intent="secondary"
                size="sm"
                trailingIcon={<RiArrowRightLine size={14} aria-hidden="true" />}
              >
                {isMobile ? "All" : "View all"}
              </Button>
            </div>

            <div
              className={
                isMobile
                  ? "grid gap-3"
                  : "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
              }
              style={isMobile ? { gridTemplateColumns: "1fr" } : undefined}
            >
              {CARTS.map((cart) => (
                <CartCard key={cart.id} cart={cart} />
              ))}
            </div>
          </section>

          <p className="text-xs text-[var(--color-text-muted)] px-2">
            Built from <strong>Button</strong>, <strong>Tag</strong>, custom icon button + sidebar
            patterns and the colour tokens documented under{" "}
            <Link href="/foundation/colors" className="text-[var(--color-brand-primary)] hover:underline">
              Foundation → Colors
            </Link>
            .
          </p>
        </main>
      </div>
        </div>
      </div>
    </div>
  );
}

function ViewportToggle({
  value,
  onChange,
}: {
  value: Viewport;
  onChange: (v: Viewport) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Viewport"
      style={{
        display: "inline-flex",
        padding: 2,
        gap: 2,
        borderRadius: 9999,
        border: "1px solid var(--color-gray-200)",
        background: "var(--color-surface)",
      }}
    >
      {([
        { key: "desktop" as const, icon: <RiComputerLine size={14} />, label: "Desktop" },
        { key: "mobile" as const, icon: <RiSmartphoneLine size={14} />, label: "Mobile" },
      ]).map((opt) => {
        const active = value === opt.key;
        return (
          <button
            key={opt.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.key)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              padding: "4px 10px",
              borderRadius: 9999,
              border: 0,
              background: active ? "var(--color-gray-900)" : "transparent",
              color: active ? "var(--color-surface)" : "var(--color-text-secondary)",
              fontFamily: "var(--font-sans)",
              fontSize: 11,
              fontWeight: 500,
              cursor: "pointer",
              transitionProperty: "background-color, color",
              transitionDuration: "120ms",
            }}
          >
            {opt.icon}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

function MobileNavbar({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <header
      style={{
        height: 56,
        background: "var(--color-surface)",
        borderBottom: "1px solid var(--color-gray-200)",
      }}
      className="flex items-center justify-between px-3"
    >
      <button
        type="button"
        aria-label="Open menu"
        onClick={onMenuClick}
        className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[var(--color-gray-700)] hover:bg-[var(--color-gray-100)] hover:text-[var(--color-gray-900)] transition-colors"
      >
        <RiMenuLine size={20} aria-hidden="true" />
      </button>
      <GreenspecLogo />
      <div className="flex items-center gap-1">
        <IconButton aria-label="Theme">
          <RiMoonLine size={18} />
        </IconButton>
        <CartButton count={4} />
      </div>
    </header>
  );
}

function CartButton({ count }: { count: number }) {
  return (
    <span style={{ position: "relative", display: "inline-flex" }}>
      <IconButton aria-label="Cart">
        <RiShoppingCart2Line size={18} />
      </IconButton>
      {count > 0 && (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 4,
            right: 4,
            minWidth: 14,
            height: 14,
            padding: "0 4px",
            borderRadius: 9999,
            background: "var(--color-red-600)",
            color: "var(--color-on-red)",
            fontFamily: "var(--font-sans)",
            fontSize: 9,
            fontWeight: 600,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid var(--color-surface)",
            lineHeight: 1,
          }}
        >
          {count}
        </span>
      )}
    </span>
  );
}

function MobileDrawer({
  open,
  onClose,
  active,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  active: string;
  onSelect: (key: string) => void;
}) {
  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden={!open}
        onClick={onClose}
        style={{
          position: "absolute",
          inset: 0,
          background: open ? "rgba(0, 0, 0, 0.4)" : "transparent",
          pointerEvents: open ? "auto" : "none",
          transition: "background-color 200ms ease",
          zIndex: 10,
        }}
      />
      {/* Drawer */}
      <aside
        aria-hidden={!open}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          bottom: 0,
          width: 260,
          background: "var(--color-surface)",
          borderRight: "1px solid var(--color-gray-200)",
          transform: open ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 220ms cubic-bezier(0.4, 0, 0.2, 1)",
          zIndex: 11,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 16px 12px",
            borderBottom: "1px solid var(--color-gray-200)",
          }}
        >
          <GreenspecLogo />
          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[var(--color-gray-700)] hover:bg-[var(--color-gray-100)] hover:text-[var(--color-gray-900)] transition-colors"
          >
            <RiCloseLine size={18} aria-hidden="true" />
          </button>
        </div>
        <nav className="flex flex-col gap-1 p-3 flex-1">
          {SIDEBAR_ITEMS.map((item) => (
            <SidebarIcon
              key={item.key}
              item={item}
              active={active === item.key}
              showLabel
              onClick={() => onSelect(item.key)}
            />
          ))}
        </nav>
        <div className="border-t border-[var(--color-gray-200)] p-3">
          <ProfileCard expanded initials="NV" name="Nicolás Vargas" email="nicolas.vargas@company.com" />
        </div>
      </aside>
    </>
  );
}

function StatCard({ stat }: { stat: (typeof STATS)[number] }) {
  return (
    <div className="flex flex-col justify-between gap-3 p-5 rounded-2xl border border-[var(--color-gray-200)] bg-[var(--color-surface)]">
      <div className="flex items-start justify-between gap-2">
        <span className="text-sm text-[var(--color-gray-600)]">{stat.label}</span>
        <span
          aria-hidden="true"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 8,
            borderRadius: 8,
            background: ACCENT_BG[stat.accent],
          }}
        >
          <RiArrowRightUpLine size={16} color={ACCENT_DOT[stat.accent]} aria-hidden="true" />
        </span>
      </div>
      <p className="text-2xl font-semibold text-[var(--color-gray-900)]">{stat.value}</p>
    </div>
  );
}

function CartCard({ cart }: { cart: Cart }) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        padding: 20,
        borderRadius: 12,
        border: "1px solid var(--color-gray-200)",
        background: "var(--color-surface)",
        transition: "border-color 150ms",
        borderColor: isHovered ? "var(--color-gray-400)" : "var(--color-gray-200)",
      }}
    >
      {/* Title row: icon + title block + ghost delete */}
      <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
        {/* Icon */}
        <span
          aria-hidden="true"
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: 8,
            borderRadius: 8,
            background: "var(--color-green-50)",
            flexShrink: 0,
          }}
        >
          <RiTruckLine size={18} color="var(--color-green-600)" />
        </span>
        {/* Title + meta */}
        <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
          <h3
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 14,
              fontWeight: 600,
              color: "var(--color-gray-900)",
              lineHeight: 1.2,
              margin: 0,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {cart.name}
          </h3>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 12,
              fontWeight: 400,
              color: "var(--color-gray-600)",
              lineHeight: 1.4,
              margin: 0,
              marginTop: 2,
            }}
          >
            {cart.itemCount} items · {cart.date}
          </p>
        </div>
        {/* Ghost delete button (Danger intent) */}
        <button
          type="button"
          aria-label={`Delete ${cart.name}`}
          onClick={(e) => e.preventDefault()}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 30,
            height: 28,
            padding: "4px 8px",
            borderRadius: 8,
            background: "transparent",
            color: "var(--color-red-600)",
            border: 0,
            cursor: "pointer",
            transitionProperty: "background-color",
            transitionDuration: "150ms",
            flexShrink: 0,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-red-50)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          <RiDeleteBin6Line size={14} aria-hidden="true" />
        </button>
      </div>

      {/* Product tags (all gray) */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        {cart.products.map((p) => (
          <Tag key={p} color="gray">
            {p}
          </Tag>
        ))}
        {cart.overflow !== undefined && cart.overflow > 0 && (
          <Tag color="gray">+{cart.overflow}</Tag>
        )}
      </div>
    </div>
  );
}

interface ColumnDef {
  label: string;
  width: string;
  align?: "left" | "right";
}

function DataTable({
  columns,
  rows,
}: {
  columns: ColumnDef[];
  rows: ReactNode[][];
}) {
  const gridTemplate = columns.map((c) => c.width).join(" ");
  return (
    <div
      style={{
        border: "1px solid var(--color-gray-200)",
        borderRadius: 8,
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: gridTemplate,
          gap: 10,
          alignItems: "center",
          padding: "12px",
          background: "var(--color-background-2)",
          borderBottom: "1px solid var(--color-gray-200)",
        }}
      >
        {columns.map((col) => (
          <span
            key={col.label}
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 12,
              fontWeight: 500,
              color: "var(--color-gray-700)",
              textAlign: col.align ?? "left",
              lineHeight: 1.2,
            }}
          >
            {col.label}
          </span>
        ))}
      </div>
      {/* Rows */}
      {rows.map((row, i) => (
        <DataRow
          key={i}
          cells={row}
          template={gridTemplate}
          isLast={i === rows.length - 1}
        />
      ))}
    </div>
  );
}

function DataRow({
  cells,
  template,
  isLast,
}: {
  cells: ReactNode[];
  template: string;
  isLast: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: "grid",
        gridTemplateColumns: template,
        gap: 10,
        alignItems: "center",
        padding: "8px 12px",
        background: isHovered ? "var(--color-background-2)" : "transparent",
        borderBottom: isLast ? "none" : "1px solid var(--color-gray-200)",
        transitionProperty: "background-color",
        transitionDuration: "120ms",
        cursor: "pointer",
      }}
    >
      {cells.map((cell, i) => (
        <div key={i} style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {cell}
        </div>
      ))}
    </div>
  );
}

function PrimaryCell({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        fontFamily: "var(--font-sans)",
        fontSize: 13,
        fontWeight: 500,
        color: "var(--color-gray-900)",
        lineHeight: 1.2,
      }}
    >
      {children}
    </span>
  );
}

function SecondaryCell({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        fontFamily: "var(--font-sans)",
        fontSize: 13,
        fontWeight: 400,
        color: "var(--color-gray-700)",
        lineHeight: 1.2,
      }}
    >
      {children}
    </span>
  );
}

function RightCell({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        display: "block",
        textAlign: "right",
        fontFamily: "var(--font-sans)",
        fontSize: 13,
        fontWeight: 500,
        color: "var(--color-gray-900)",
        lineHeight: 1.2,
      }}
    >
      {children}
    </span>
  );
}

function StatusTag({ status }: { status: QuoteRow["status"] }) {
  const map: Record<QuoteRow["status"], { variant: StatusBadgeVariant; label: string }> = {
    approved: { variant: "success", label: "Approved" },
    pending: { variant: "pending", label: "Pending" },
    sent: { variant: "info", label: "Sent" },
    rejected: { variant: "danger", label: "Rejected" },
  };
  return <StatusBadge variant={map[status].variant}>{map[status].label}</StatusBadge>;
}

function OrderStatusTag({ status }: { status: OrderRow["status"] }) {
  const map: Record<OrderRow["status"], { variant: StatusBadgeVariant; label: string }> = {
    delivered: { variant: "success", label: "Delivered" },
    shipped: { variant: "info", label: "Shipped" },
    processing: { variant: "pending", label: "Processing" },
  };
  return <StatusBadge variant={map[status].variant}>{map[status].label}</StatusBadge>;
}


type TagColor = Accent | "gray";

function Tag({ color, children }: { color: TagColor; children: ReactNode }) {
  const map: Record<TagColor, { bg: string; text: string }> = {
    blue: { bg: "var(--color-blue-100)", text: "var(--color-blue-900)" },
    yellow: { bg: "var(--color-yellow-100)", text: "var(--color-yellow-900)" },
    green: { bg: "var(--color-green-100)", text: "var(--color-green-900)" },
    red: { bg: "var(--color-red-100)", text: "var(--color-red-900)" },
    gray: { bg: "var(--color-secondary-200)", text: "var(--color-gray-900)" },
  };
  const c = map[color];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "0 8px",
        height: 20,
        borderRadius: 4,
        background: c.bg,
        color: c.text,
        fontFamily: "var(--font-sans)",
        fontSize: 10,
        fontWeight: 500,
        lineHeight: 1.2,
      }}
    >
      {children}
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
    <button
      type="button"
      aria-label={ariaLabel}
      className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[var(--color-gray-700)] hover:bg-[var(--color-gray-100)] hover:text-[var(--color-gray-900)] transition-colors"
    >
      {children}
    </button>
  );
}

function SidebarToggleButton({
  open,
  onClick,
}: {
  open: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
      className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[var(--color-gray-700)] hover:bg-[var(--color-gray-100)] hover:text-[var(--color-gray-900)] transition-colors"
    >
      {open ? (
        <RiSidebarFoldLine size={20} aria-hidden="true" />
      ) : (
        <RiSidebarUnfoldLine size={20} aria-hidden="true" />
      )}
    </button>
  );
}

function NotificationButton() {
  return (
    <span style={{ position: "relative", display: "inline-flex" }}>
      <IconButton aria-label="Notifications">
        <RiNotification3Line size={18} />
      </IconButton>
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 6,
          right: 6,
          width: 8,
          height: 8,
          borderRadius: 9999,
          background: "var(--color-red-600)",
          border: "2px solid var(--color-surface)",
        }}
      />
    </span>
  );
}

function Avatar({ initials, size = 36 }: { initials: string; size?: number }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        borderRadius: 9999,
        background: "var(--color-green-50)",
        color: "var(--color-green-700)",
        fontFamily: "var(--font-sans)",
        fontSize: size <= 32 ? 11 : 12,
        fontWeight: 600,
        flexShrink: 0,
      }}
    >
      {initials}
    </span>
  );
}

function ProfileCard({
  expanded,
  initials,
  name,
  email,
}: {
  expanded: boolean;
  initials: string;
  name: string;
  email: string;
}) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <button
      type="button"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={`Open profile menu for ${name}`}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        width: "100%",
        padding: 8,
        border: 0,
        borderRadius: 8,
        background: isHovered ? "var(--color-secondary-100)" : "transparent",
        cursor: "pointer",
        textAlign: "left",
        justifyContent: expanded ? "flex-start" : "center",
        transitionProperty: "background-color",
        transitionDuration: "150ms",
      }}
    >
      <Avatar initials={initials} size={32} />
      {expanded && (
        <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 12,
              fontWeight: 500,
              color: "var(--color-gray-900)",
              lineHeight: 1.2,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {name}
          </span>
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: 10,
              fontWeight: 400,
              color: "var(--color-gray-600)",
              lineHeight: 1.2,
              marginTop: 2,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {email}
          </span>
        </span>
      )}
    </button>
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
        fontSize: 18,
        color: "#2DAB66",
        letterSpacing: "-0.01em",
        lineHeight: 1,
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3c5 0 9 4 9 9 0 4.5-3.5 8.5-8 9-1-3-1-6 0-9 1-3 4-6 8-7-3 .5-6 2.5-8 5-2 2.5-3 5.5-3 9 0-5 4-9 9-9"
          fill="#2DAB66"
        />
      </svg>
      Greenspec
    </span>
  );
}

interface SidebarItemProps {
  item: { key: string; icon: ReactNode; label: string; badge?: boolean };
  active: boolean;
  showLabel?: boolean;
  onClick: () => void;
}

function SidebarIcon({ item, active, showLabel = false, onClick }: SidebarItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  const bg = active
    ? "var(--color-green-50)"
    : isHovered
    ? "var(--color-secondary-100)"
    : "transparent";
  const color = active
    ? "var(--color-green-600)"
    : isHovered
    ? "var(--color-secondary-900)"
    : "var(--color-secondary-700)";
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={item.label}
      aria-current={active ? "page" : undefined}
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: showLabel ? "flex-start" : "center",
        gap: 10,
        width: showLabel ? "100%" : 40,
        height: 40,
        padding: showLabel ? "0 12px" : 0,
        background: bg,
        color,
        border: 0,
        borderRadius: 8,
        cursor: "pointer",
        fontFamily: "var(--font-sans)",
        fontSize: 14,
        fontWeight: 400,
        lineHeight: 1.4,
        transitionProperty: "background-color, color",
        transitionDuration: "150ms",
      }}
    >
      {active && (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            left: -12,
            top: "50%",
            transform: "translateY(-50%)",
            width: 3,
            height: 26,
            borderRadius: "0 9999px 9999px 0",
            background: "var(--color-green-600)",
          }}
        />
      )}
      <span style={{ position: "relative", display: "inline-flex" }}>
        {item.icon}
        {item.badge && (
          <span
            aria-hidden="true"
            style={{
              position: "absolute",
              top: -1,
              right: -1,
              width: 6,
              height: 6,
              borderRadius: 9999,
              background: "var(--color-red-600)",
              border: "1px solid var(--color-surface)",
            }}
          />
        )}
      </span>
      {showLabel && <span>{item.label}</span>}
    </button>
  );
}
