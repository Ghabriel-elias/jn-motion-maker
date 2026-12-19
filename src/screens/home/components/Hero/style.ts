export const styles = {
  section:
    "film-grain relative flex items-center overflow-hidden bg-night pt-24 pb-14 sm:pt-32 lg:min-h-[100svh] lg:pt-24 lg:pb-12",
  backdrop: "pointer-events-none absolute inset-0",
  glowTop: "absolute -top-52 left-[10%] h-[36rem] w-[52rem] rounded-full bg-violet/22 blur-[140px]",
  glowBottom:
    "absolute right-[-10%] bottom-[-20%] h-[30rem] w-[34rem] rounded-full bg-violet-dark/25 blur-[130px]",
  grid: "absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_60%_40%,black_20%,transparent_70%)] bg-[size:80px_80px]",
  content: "container-x relative grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-10",
  copy: "max-lg:text-center",
  badge:
    "fade-up inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/5 px-3.5 py-1.5 text-[12px] font-semibold text-paper/85 backdrop-blur sm:px-4 sm:py-2 sm:text-[13px]",
  badgeDot: "relative flex size-2.5",
  badgePulse: "pulse-ring absolute inset-0 rounded-full bg-online",
  badgeCore: "relative size-2.5 rounded-full bg-online",
  title:
    "fade-up mt-5 text-[2.3rem] leading-[.98] text-white [animation-delay:.08s] sm:mt-7 sm:text-[4.4rem] lg:text-[4.6rem] xl:text-[5.4rem]",
  titleScript: "script text-glow pr-1 text-[1.1em] leading-[.8]",
  description:
    "fade-up mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-paper/70 sm:mt-7 [animation-delay:.16s] sm:text-lg lg:mx-0",
  actions:
    "fade-up mt-7 flex gap-2.5 [animation-delay:.24s] sm:mt-9 sm:gap-3 max-lg:sm:justify-center",
  quoteButton: "h-12 flex-1 px-5 text-[15px] sm:h-14 sm:flex-none sm:px-8 sm:text-base",
  reelsButton:
    "h-12 flex-1 px-5 text-[15px] font-semibold sm:h-14 sm:flex-none sm:px-7 sm:text-base",
  highlights:
    "fade-up mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-paper/60 sm:mt-10 sm:gap-x-7 sm:gap-y-3 sm:text-sm [animation-delay:.32s] max-lg:justify-center",
  highlight: "flex items-center gap-2",
  highlightIcon: "size-4 text-violet-light",
};
