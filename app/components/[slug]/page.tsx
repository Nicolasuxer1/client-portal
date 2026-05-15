import { notFound } from "next/navigation";
import { dsComponents } from "@/lib/tokens";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { VariantCodeTabs } from "@/components/ui/VariantCodeTabs";
import { PropsTable } from "@/components/ui/PropsTable";
import { UsageCard } from "@/components/ui/UsageCard";
import { ComponentDemo } from "@/components/ui/ComponentDemo";
import { ButtonDemo } from "@/components/demos/ButtonDemo";
import { CheckboxDemo } from "@/components/demos/CheckboxDemo";
import { RadioDemo } from "@/components/demos/RadioDemo";
import { InputDemo } from "@/components/demos/InputDemo";
import { DropdownDemo } from "@/components/demos/DropdownDemo";
import { PhoneInputDemo } from "@/components/demos/PhoneInputDemo";
import { TextareaDemo } from "@/components/demos/TextareaDemo";
import { ToggleDemo } from "@/components/demos/ToggleDemo";
import { UploadDemo } from "@/components/demos/UploadDemo";
import { FileCardDemo } from "@/components/demos/FileCardDemo";
import { FileDetailDemo } from "@/components/demos/FileDetailDemo";
import { ModalDemo } from "@/components/demos/ModalDemo";
import { TooltipDemo } from "@/components/demos/TooltipDemo";
import { NavbarDemo } from "@/components/demos/NavbarDemo";
import { TabsDemo } from "@/components/demos/TabsDemo";
import { SidebarDemo } from "@/components/demos/SidebarDemo";
import { SideoverDemo } from "@/components/demos/SideoverDemo";
import { BadgeDemo } from "@/components/demos/BadgeDemo";
import { ChipDemo } from "@/components/demos/ChipDemo";
import { TagDemo } from "@/components/demos/TagDemo";
import { TableDemo } from "@/components/demos/TableDemo";
import { StepperDemo } from "@/components/demos/StepperDemo";
import { ToastDemo } from "@/components/demos/ToastDemo";
import { SearchBarDemo } from "@/components/demos/SearchBarDemo";

const CUSTOM_DEMOS: Record<string, React.ComponentType> = {
  button: ButtonDemo,
  checkbox: CheckboxDemo,
  radio: RadioDemo,
  input: InputDemo,
  dropdown: DropdownDemo,
  "phone-input": PhoneInputDemo,
  textarea: TextareaDemo,
  toggle: ToggleDemo,
  upload: UploadDemo,
  "file-card": FileCardDemo,
  "file-detail": FileDetailDemo,
  modal: ModalDemo,
  tooltip: TooltipDemo,
  navigation: NavbarDemo,
  tabs: TabsDemo,
  sidebar: SidebarDemo,
  "side-over": SideoverDemo,
  badge: BadgeDemo,
  chip: ChipDemo,
  tag: TagDemo,
  table: TableDemo,
  stepper: StepperDemo,
  toast: ToastDemo,
  "search-bar": SearchBarDemo,
};

export function generateStaticParams() {
  return dsComponents.components.map((c) => ({ slug: c.slug }));
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const component = dsComponents.components.find((c) => c.slug === slug);
  if (!component) notFound();

  const CustomDemo = CUSTOM_DEMOS[slug];

  return (
    <div className="flex flex-col gap-10 sm:gap-16 max-w-4xl min-w-0">
      <header className="flex flex-col gap-3">
        <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
          {component.category}
        </span>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text-primary)] tracking-tight">
          {component.name}
        </h1>
        <p className="text-base sm:text-lg text-[var(--color-text-secondary)] leading-relaxed">
          {component.description}
        </p>
        <div className="flex items-center gap-3 mt-1">
          <StatusBadge status={component.status} />
          <a
            href={component.figmaUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-[var(--color-brand-primary)] hover:underline"
          >
            View in Figma ↗
          </a>
        </div>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="section-title">Preview</h2>
        {CustomDemo ? <CustomDemo /> : <ComponentDemo variants={component.variants} />}
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="section-title">Code</h2>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Tailwind CSS implementation. Switch tabs to inspect each variant.
        </p>
        <VariantCodeTabs variants={component.variants} />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="section-title">Anatomy</h2>
        <ol className="list-decimal pl-5 space-y-1.5 text-sm text-[var(--color-text-secondary)]">
          {component.anatomy.map((part, i) => (
            <li key={i}>{part}</li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="section-title">Props</h2>
        <PropsTable props={component.props} />
      </section>

      {component.usage && (
        <section className="flex flex-col gap-4">
          <h2 className="section-title">Usage</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <UsageCard type="do" items={component.usage.do} />
            <UsageCard type="dont" items={component.usage.dont} />
          </div>
        </section>
      )}
    </div>
  );
}
