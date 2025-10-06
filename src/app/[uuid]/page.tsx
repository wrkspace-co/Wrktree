"use client";

import ThemeToggle from "@/@components/ThemeToggle";
import useSettings from "@/@hooks/useSettings";

export default function page() {
  const settings = useSettings()

  return (
    <div>{settings.title}</div>
  )
}
