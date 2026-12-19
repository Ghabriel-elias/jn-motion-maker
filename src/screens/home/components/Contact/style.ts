export const styles = {
  section: "film-grain relative overflow-hidden bg-night-2 py-16 sm:py-32",
  strip:
    "pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 -rotate-6 justify-center gap-4 opacity-[.13]",
  stripImage: "w-44 shrink-0 rounded-2xl",
  glow: "pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(140,82,255,.22),transparent_70%)]",
  container: "container-x relative text-center",
  kicker: "kicker flex items-center justify-center gap-3 text-violet-light",
  kickerDot: "size-2 rounded-full bg-rec",
  title:
    "mx-auto mt-4 max-w-4xl text-[2.4rem] leading-[.95] text-white sm:mt-5 sm:text-[5rem] lg:text-[6.2rem]",
  titleScript: "script text-glow pr-2",
  description: "mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-paper/70 sm:mt-6 sm:text-lg",
  actions: "mt-8 flex flex-col justify-center gap-2.5 sm:mt-10 sm:flex-row sm:gap-3",
  whatsButton:
    "h-12 border-0 bg-whats px-8 text-[15px] font-bold text-white shadow-lg sm:h-14 sm:text-base shadow-whats/25 hover:bg-whats-hover! hover:text-white!",
  instagramButton: "h-12 px-8 text-[15px] font-semibold sm:h-14 sm:text-base",
  channels: "mx-auto mt-10 grid max-w-4xl gap-2 text-left sm:mt-16 sm:grid-cols-3 sm:gap-3",
  channel:
    "group flex h-full items-center gap-3 rounded-2xl bg-night/70 p-3 sm:gap-3.5 sm:p-4 ring-1 ring-white/10 backdrop-blur-md transition",
  channelLink: "hover:-translate-y-0.5 hover:ring-violet/60",
  channelIcon: "grid size-10 shrink-0 place-items-center rounded-xl text-white sm:size-11",
  channelText: "min-w-0",
  channelLabel: "block text-[11px] font-bold tracking-[0.2em] text-paper/45 uppercase",
  channelValue: "block font-semibold text-white",
  channelArrow: "ml-auto size-4 shrink-0 text-paper/40 transition group-hover:text-white",
};
