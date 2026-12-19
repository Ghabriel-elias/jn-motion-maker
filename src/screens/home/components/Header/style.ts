import { colors } from "@/style/theme";

export const styles = {
  header:
    "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300",
  headerScrolled: "bg-night/85 shadow-[0_1px_0_rgba(255,255,255,.06)] backdrop-blur-xl",
  headerTop: "bg-transparent",
  bar: "container-x flex h-[4.5rem] items-center justify-between gap-4",
  logoLink: "shrink-0 rounded-sm",
  desktopNav: "hidden xl:block",
  desktopList:
    "flex items-center gap-1 rounded-full border border-white/8 bg-white/[.03] p-1 backdrop-blur",
  desktopLink:
    "block rounded-full px-4 py-2 text-sm font-medium text-paper/75 transition hover:bg-white/8 hover:text-white",
  actions: "flex items-center gap-2",
  quoteButton: "hidden px-6 text-sm font-semibold sm:inline-flex",
  menuButton: "size-11 text-white hover:bg-white/10 hover:text-white xl:hidden",
  mobileList: "flex flex-col",
  mobileItem: "fade-up",
  mobileLink:
    "group flex items-center justify-between border-b border-white/8 py-4 font-display text-2xl font-semibold tracking-tight text-white transition hover:text-violet-light",
  mobileLinkIcon: "size-5 text-violet-light transition-transform group-hover:translate-x-1",
  drawerFooter: "mt-auto space-y-3 pt-8",
  whatsButton:
    "h-13 border-0 bg-whats font-bold text-white shadow-lg shadow-black/20 hover:bg-whats-hover! hover:text-white!",
  instagramButton: "h-13",
  city: "flex items-center justify-center gap-2 pt-2 text-sm text-paper/55",
};

export const drawerClassNames = {
  section: "film-grain",
  header: "border-white/10!",
  body: "flex flex-col",
};

export const drawerStyles = {
  section: {
    background: `radial-gradient(120% 60% at 100% 0%, rgba(140,82,255,.25), transparent 60%), ${colors.night}`,
  },
  body: { padding: "8px 24px 28px" },
};
