import React from "react";

import SettingsProvider from "@/@contexts/settingsContext";
import ThemeProvider from "@/@contexts/themeContext";
import getSettings from "@/@services/getSettings";

export default async function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSettings();

  return (
    <SettingsProvider settings={settings}>
      <ThemeProvider>{children}</ThemeProvider>
    </SettingsProvider>
  );
}
