import Link from "next/link";
import { dsTokens, dsComponents } from "@/lib/tokens";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-12 max-w-3xl">
      <header className="flex flex-col gap-3">
        <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
          Greenspec
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text-primary)] tracking-tight">
          Web &amp; Client Portal Design System
        </h1>
        <p className="text-base sm:text-lg text-[var(--color-text-secondary)] leading-relaxed">
          Source of truth for tokens, components, and patterns used across the Greenspec public
          website and Client Portal. Every component is documented with a live preview, an
          interactive demo, and copyable Tailwind CSS code.
        </p>
        <div className="flex flex-wrap gap-2 mt-2 text-xs text-[var(--color-text-muted)]">
          <span>Figma file: {dsTokens.metadata.figmaFileName}</span>
          <span>·</span>
          <span>Updated {dsTokens.metadata.lastUpdated}</span>
          <span>·</span>
          <span>v{dsTokens.metadata.version}</span>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FeatureCard
          title="Foundation"
          description="Color palette, typography, spacing, and design tokens powering the system."
          href="/foundation/colors"
        />
        <FeatureCard
          title="Components"
          description={`${dsComponents.components.length} documented components, from Buttons to Modals.`}
          href={`/components/${dsComponents.components[0].slug}`}
        />
        <FeatureCard
          title="Theme toggle"
          description="Switch between Light and Dark mode at any time using the toggle in the sidebar."
          href="/foundation/colors"
        />
        <FeatureCard
          title="Copy-ready code"
          description="Each component variant ships with Tailwind CSS code ready to paste into your app."
          href={`/components/${dsComponents.components[0].slug}`}
        />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="section-title">Quick reference</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Stat label="Colors" value={dsTokens.colors.length.toString()} />
          <Stat label="Typography styles" value={dsTokens.typography.length.toString()} />
          <Stat label="Spacing tokens" value={dsTokens.spacing.length.toString()} />
          <Stat label="Components" value={dsComponents.components.length.toString()} />
        </div>
      </section>
    </div>
  );
}

interface FeatureCardProps {
  title: string;
  description: string;
  href: string;
}

function FeatureCard({ title, description, href }: FeatureCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col gap-2 p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-brand-primary)] transition-colors"
    >
      <h3 className="text-base font-semibold text-[var(--color-text-primary)]">{title}</h3>
      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{description}</p>
      <span className="mt-2 text-sm font-medium text-[var(--color-brand-primary)] group-hover:underline">
        Explore →
      </span>
    </Link>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
      <p className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">{label}</p>
      <p className="text-2xl font-bold text-[var(--color-text-primary)] mt-1">{value}</p>
    </div>
  );
}
