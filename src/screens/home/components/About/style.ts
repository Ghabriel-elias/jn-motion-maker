export const styles = {
  section: "film-grain relative overflow-hidden bg-night-2 py-16 sm:py-32",
  glow: "pointer-events-none absolute bottom-0 -left-40 size-[34rem] rounded-full bg-violet/15 blur-[130px]",
  container: "container-x relative grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20",
  portrait: "relative mx-auto w-full max-w-[14.5rem] sm:max-w-[22rem] lg:max-w-[25rem]",
  film: "relative -rotate-3 rounded-[1.1rem] bg-film px-5 py-3.5 sm:rounded-[1.4rem] sm:px-7 sm:py-5 shadow-[0_40px_100px_-30px_rgba(140,82,255,.55)] ring-1 ring-white/10",
  holesLeft:
    "film-holes absolute inset-y-3 left-1.5 w-2.5 sm:left-2 sm:w-3.5 rounded-sm bg-white/12",
  holesRight:
    "film-holes absolute inset-y-3 right-1.5 w-2.5 sm:right-2 sm:w-3.5 rounded-sm bg-white/12",
  photo: "aspect-[540/800] w-full rounded-lg object-cover object-[50%_35%]",
  stamp:
    "absolute -top-6 -right-8 rotate-[5deg] font-display text-[1.75rem] leading-none font-extrabold tracking-tight text-violet drop-shadow-[0_6px_0_rgba(0,0,0,.6)] sm:-right-10 sm:text-[3.2rem]",
  sparkles: "absolute -bottom-8 left-1/2 -translate-x-1/2",
  facts: "mt-7 grid grid-cols-2 gap-2 sm:mt-9 sm:gap-3",
  fact: "flex items-center gap-2.5 rounded-xl bg-white/[.04] p-3 ring-1 ring-white/8 sm:gap-3.5 sm:rounded-2xl sm:p-4",
  factIcon:
    "grid size-8 shrink-0 place-items-center rounded-lg bg-violet/18 text-violet-light sm:size-11 sm:rounded-xl",
  factText: "min-w-0",
  factLabel:
    "block text-[9.5px] font-bold tracking-[0.18em] text-paper/45 uppercase sm:text-[11px]",
  factValue: "block text-[13px] leading-tight font-semibold text-white sm:text-base",
  quote:
    "mt-6 rounded-[1.3rem] border-2 border-violet/70 bg-violet/[.07] px-5 py-5 sm:mt-8 sm:rounded-[1.6rem] sm:px-7 sm:py-7",
  quoteText:
    "font-display text-[1.12rem] leading-snug font-semibold tracking-tight text-white sm:text-[1.7rem]",
  quoteMarkOpen: "script mr-0.5 text-[1.3em] leading-none font-normal text-violet",
  quoteMarkClose: "script ml-0.5 text-[1.3em] leading-none font-normal text-violet",
  quoteScript: "script font-normal text-violet-light",
  bio: "mt-5 text-[14.5px] leading-relaxed text-paper/65 sm:mt-6 sm:text-base",
  actions: "mt-7 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:gap-3",
};
