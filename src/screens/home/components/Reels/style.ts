export const styles = {
  section: "film-grain relative overflow-hidden bg-night-2 py-16 sm:py-32",
  glow: "pointer-events-none absolute top-0 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-violet/12 blur-[120px]",
  container: "container-x relative",
  heading: "flex flex-col justify-between gap-8 lg:flex-row lg:items-end",
  arrows: "hidden gap-2 lg:flex",
  arrow:
    "grid size-12 place-items-center rounded-full border border-white/15 text-white transition hover:border-violet hover:bg-violet disabled:cursor-default disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:bg-transparent",
  rail: "no-scrollbar mt-8 flex snap-x snap-mandatory gap-3 sm:mt-12 sm:gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain [margin-inline:calc(50%-50vw)] [scroll-padding-inline:max(1.25rem,calc(50vw-40rem+2rem))] px-[max(1.25rem,calc(50vw-40rem+2rem))] pt-2 pb-6 sm:[scroll-padding-inline:max(2rem,calc(50vw-40rem+2rem))] sm:px-[max(2rem,calc(50vw-40rem+2rem))]",
  slide: "w-[10.5rem] shrink-0 snap-start sm:w-[16rem]",
  allReels:
    "group relative flex aspect-[9/16] w-full flex-col justify-between overflow-hidden rounded-[1.1rem] bg-[radial-gradient(120%_80%_at_0%_0%,#b994ff_0%,#8c52ff_40%,#3a1a8a_100%)] p-4 text-white ring-1 ring-white/15 transition duration-500 hover:-translate-y-1 sm:rounded-[1.6rem] sm:p-6",
  allReelsIcon: "size-7 sm:size-9",
  allReelsTitle:
    "block font-display text-[1.45rem] leading-[1.02] font-bold tracking-tight sm:text-[2rem]",
  allReelsHandle:
    "mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-white/85 sm:mt-4 sm:text-sm",
  allReelsArrow: "size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
  footer: "mt-2 flex items-center gap-4",
  progressTrack: "h-[3px] flex-1 overflow-hidden rounded-full bg-white/10",
  progressBar:
    "h-full rounded-full bg-gradient-to-r from-violet to-violet-light transition-[width] duration-150",
  swipeHint: "text-xs font-medium text-paper/45 lg:hidden",
};
