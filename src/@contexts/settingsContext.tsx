"use client";

import { createContext, type ReactNode } from "react";

import type Settings from "@/@types/Settings";

export const settingsContext = createContext<Settings | null>(null);

type SettingsProviderProps = {
  children: ReactNode;
  settings: Settings;
};

const SettingsProvider = ({ children, settings }: SettingsProviderProps) => (
  <settingsContext.Provider value={settings}>{children}</settingsContext.Provider>
);

export default SettingsProvider;
