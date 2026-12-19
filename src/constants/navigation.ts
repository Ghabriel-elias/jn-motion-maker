import type { NavItem } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Serviços", href: "#servicos" },
  { label: "Reels", href: "#reels" },
  { label: "Eventos", href: "#eventos" },
  { label: "Como funciona", href: "#processo" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export const QUOTE_NAV_ITEM: NavItem = { label: "Pedir Orçamento", href: "#orcamento" };

export const MOBILE_NAV_ITEMS: NavItem[] = [...NAV_ITEMS, QUOTE_NAV_ITEM];

export const DESKTOP_MIN_WIDTH = 1280;
