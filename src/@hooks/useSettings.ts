"use client";

import { useContext } from "react";

import { settingsContext } from "@/@contexts/settingsContext";
import type Settings from "@/@types/Settings";

const useSettings = (): Settings => {
  const context = useContext(settingsContext);

  if (!context) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }

  return context;
};

export default useSettings;
