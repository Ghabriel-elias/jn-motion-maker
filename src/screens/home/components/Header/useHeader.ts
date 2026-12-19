import { useEffect, useState } from "react";

import { DESKTOP_MIN_WIDTH } from "@/constants";
import { useScrolledPast } from "@/hooks/useScrolledPast";

export function useHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolledPast(30);

  useEffect(() => {
    if (!menuOpen) return;
    const onResize = () => {
      if (window.innerWidth >= DESKTOP_MIN_WIDTH) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [menuOpen]);

  return {
    menuOpen,
    scrolled,
    openMenu: () => setMenuOpen(true),
    closeMenu: () => setMenuOpen(false),
  };
}
