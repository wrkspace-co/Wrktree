import ContactType from "@/@consts/ContactType";
import SectionType from "@/@consts/SectionType";

export interface Contact {
  active: boolean;
  type: ContactType;
  value: string;
}

export interface Link {
  id: number;
  active: boolean;
  label: string;
  icon?: string;
  description?: string;
  url: string;
  background_image_url: string;
}

export interface Section {
  id: number;
  type: SectionType;
  title: string;
  links?: Link[]
  url?: string
}

export interface MainCTA {
  active: boolean;
  label: string;
  url: string;
  promotion: {
    active: boolean;
    type: string;
    value: number;
    timeout: {
      active: boolean;
      countdown: number;
    }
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
  photo_url: string;
  banner_url: string;
  logo_url?: string;
  title: string;
  description?: string;
  main_cta: MainCTA;
  contacts: Contact[];
  sections: Section[]
  default_theme: ThemeVariant;
  colors: SettingsColors;
}
