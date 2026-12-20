"use client";

import { usePathname } from "next/navigation";
import NavbarComponent from "@/component/navbar/NavbarComponent";
import FooterComponent from "@/component/footer/FooterComponent";
import ScrollAmbientGradient from "@/component/animation/ScrollAmbientGradient";

export default function SiteChrome({ children }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const hideChrome = pathname?.startsWith("/projects/") || isAdmin;
  const showChrome = !hideChrome;

  return (
    <>
      {!isAdmin && <ScrollAmbientGradient />}
      {showChrome && <NavbarComponent />}
      <main className={!isAdmin ? "relative z-10" : undefined}>{children}</main>
      {showChrome && <FooterComponent />}
    </>
  );
}
