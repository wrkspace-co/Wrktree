export interface Contact {
  active: boolean;
  type: string;
  value: string;
}

export interface MainCTA {
  active: boolean;
  label: string;
  url: string;
  promotion: {
    active: boolean;
    type: string;
    value: number;
  };
}

export type ThemeVariant = "light" | "dark";

export interface ThemePalette {
  background: string;
  foreground: string;
}

export type SettingsColors = Record<ThemeVariant, ThemePalette>;

export default interface Settings {
  id: number;
  banner_url: string;
  logo_url: string;
  title: string;
  main_cta: MainCTA;
  contacts: Contact[];
  default_theme: ThemeVariant;
  colors: SettingsColors;
}
