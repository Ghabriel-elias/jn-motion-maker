import { INSTAGRAM_GRADIENT } from "@/style/classes";

export const styles = {
  instagram: `border-0 bg-transparent bg-origin-border ${INSTAGRAM_GRADIENT} shadow-lg shadow-black/40 hover:brightness-110 max-sm:hidden`,
  whatsApp: "bg-whats shadow-lg shadow-black/40 hover:bg-whats-hover",
  icon: "size-5 text-white",
};

export const groupStyle = {
  insetInlineEnd: 16,
  bottom: "max(16px, env(safe-area-inset-bottom))",
};
