"use client";

import ThemeToggle from "@/@components/ThemeToggle";
import BannerMain from "./_components/BannerMain";
import LinkList from "./_components/SliderMain";
import FooterMain from "./_components/FooterMain";
import SectionsMain from "./_components/SectionsMain";

export default function page() {
  return (
    <div className="flex flex-col gap-y-16 bg-background">
      <BannerMain />
      <SectionsMain />
      <FooterMain />
    </div>
  )
}
