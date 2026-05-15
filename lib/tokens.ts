import tokens from "@/data/greenspec-tokens.json";
import components from "@/data/greenspec-components.json";

export type ColorToken = {
  name: string;
  family: string;
  light: string;
  dark: string;
  cssVar: string;
  description?: string;
};

export type SemanticColorToken = {
  name: string;
  light: string;
  dark: string;
  cssVar: string;
  description?: string;
};

export type TypographyToken = {
  name: string;
  fontFamily: string;
  fontSize: string;
  fontWeight: string;
  lineHeight: string;
  letterSpacing?: string;
  cssVar: string;
  tailwindClass: string;
  usage?: string;
};

export type SpacingToken = {
  name: string;
  value: string;
  rem: string;
  cssVar: string;
  tailwindClass: string;
};

export type RadiusToken = {
  name: string;
  value: string;
  cssVar: string;
  tailwindClass: string;
  usage?: string;
};

export type ShadowToken = {
  name: string;
  light: string;
  dark: string;
  cssVar: string;
  tailwindClass: string;
  usage?: string;
};

export type ComponentVariant = {
  name: string;
  props: Record<string, string | number | boolean>;
  tailwindCode: string;
};

export type ComponentProp = {
  name: string;
  type: string;
  options?: string[];
  default: string | number | boolean;
  description?: string;
};

export type DSComponent = {
  id: string;
  name: string;
  slug: string;
  description: string;
  figmaUrl: string;
  category: string;
  variants: ComponentVariant[];
  props: ComponentProp[];
  anatomy: string[];
  usage?: { do: string[]; dont: string[] };
  status: "stable" | "beta" | "deprecated";
};

export const dsTokens = tokens as {
  metadata: { figmaFileKey: string; figmaFileName: string; lastUpdated: string; version: string };
  colors: ColorToken[];
  semanticColors: SemanticColorToken[];
  typography: TypographyToken[];
  spacing: SpacingToken[];
  borderRadius: RadiusToken[];
  shadows: ShadowToken[];
};

export const dsComponents = components as {
  metadata: { lastUpdated: string; totalComponents: number };
  components: DSComponent[];
};

export function groupColorsByFamily(colors: ColorToken[]): Record<string, ColorToken[]> {
  return colors.reduce<Record<string, ColorToken[]>>((acc, color) => {
    if (!acc[color.family]) acc[color.family] = [];
    acc[color.family].push(color);
    return acc;
  }, {});
}

export function groupComponentsByCategory(items: DSComponent[]): Record<string, DSComponent[]> {
  return items.reduce<Record<string, DSComponent[]>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});
}
