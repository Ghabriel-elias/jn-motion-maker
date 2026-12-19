export const styles = {
  card: "group relative block aspect-[9/16] w-full overflow-hidden rounded-[1.1rem] sm:rounded-[1.6rem] bg-night-3 ring-1 ring-white/10 transition duration-500 hover:-translate-y-1 hover:ring-violet/70 hover:shadow-[0_25px_60px_-25px_rgba(140,82,255,.7)]",
  image: "size-full object-cover transition duration-700 group-hover:scale-[1.05]",
  preview:
    "absolute inset-0 size-full object-cover opacity-0 transition duration-500 group-hover:opacity-100",
  shade: "absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/30",
  tag: "absolute top-3 left-3 rounded-full bg-black/45 px-2.5 py-0.5 text-[9px] sm:top-4 sm:left-4 sm:px-3 sm:py-1 sm:text-[10.5px] font-bold tracking-[0.16em] text-white uppercase backdrop-blur-md",
  duration:
    "absolute top-3 right-3 rounded-md bg-black/55 px-1.5 py-0.5 font-mono text-[10px] sm:top-4 sm:right-4 sm:px-2 sm:text-[11px] text-white",
  playLayer: "absolute inset-0 grid place-items-center",
  playButton:
    "grid size-11 place-items-center rounded-full bg-white/15 sm:size-16 text-white ring-1 ring-white/40 backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-violet group-hover:ring-violet",
  playIcon: "ml-0.5 size-4 fill-current sm:ml-1 sm:size-6",
  info: "absolute inset-x-0 bottom-0 p-3.5 text-left sm:p-5",
  title:
    "block font-display text-[0.98rem] leading-tight font-semibold tracking-tight text-white sm:text-[1.2rem]",
  action:
    "mt-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-white/70 sm:mt-2 sm:text-[12.5px]",
};
