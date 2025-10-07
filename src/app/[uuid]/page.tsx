"use client";

import ThemeToggle from "@/@components/ThemeToggle";
import BannerMain from "./_components/BannerMain";
import LinkList from "./_components/LinkList";

export default function page() {
  return (
    <div className="flex flex-col gap-y-16 bg-background">
      <BannerMain />
      <LinkList />
    </div>
  )
}
