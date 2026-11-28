export const visualKeys = ['colorTheme', 'iconTheme', 'productIconTheme'] as const;
export type VisualKey = typeof visualKeys[number];
export type VisualValue = string | null | undefined;
export type Selection = Partial<Record<VisualKey, string>>;
export type Scope = 'user' | 'workspace';

export interface Options {
  colorTheme: string[];
  iconTheme: { id: string; label: string }[];
  productIconTheme: { id: string; label: string }[];
}

export const defaultProductIcons = 'Default';

export const profiles = [
  { name: 'Full Stack', description: 'Balanced visuals for everyday development.', colorTheme: 'DevLite Dark', iconTheme: 'devlite-colorful', productIconTheme: 'devlite-product-icons' },
  { name: 'Frontend', description: 'Light surfaces for web languages and frontend frameworks.', colorTheme: 'DevLite Light', iconTheme: 'devlite-colorful', productIconTheme: 'devlite-product-icons' },
  { name: 'Backend', description: 'Quiet file icons for APIs, services and backend languages.', colorTheme: 'DevLite Dark', iconTheme: 'devlite-minimal', productIconTheme: 'devlite-product-icons' },
  { name: 'DevOps', description: 'Vivid file icons for infrastructure and containers.', colorTheme: 'DevLite Dark', iconTheme: 'devlite-neon', productIconTheme: 'devlite-product-icons' },
  { name: 'Database', description: 'Light editor and muted accents for SQL and configuration.', colorTheme: 'DevLite Light', iconTheme: 'devlite-minimal', productIconTheme: defaultProductIcons },
  { name: 'System Developer', description: 'Monochrome file icons for systems programming.', colorTheme: 'DevLite Dark', iconTheme: 'devlite-mono', productIconTheme: defaultProductIcons }
] as const;

export function isAllowed(options: Options, key: VisualKey, value: string): boolean {
  return key === 'colorTheme' ? options.colorTheme.includes(value) : options[key].some(({ id }) => id === value);
}
