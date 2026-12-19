export const styles = {
  wrapper: "fade-up relative mx-auto w-[12.5rem] [animation-delay:.25s] sm:w-[17.5rem]",
  floatingLeft:
    "float-a absolute top-12 -left-36 hidden w-40 rounded-2xl opacity-80 shadow-2xl ring-1 ring-white/15 sm:block xl:-left-44 xl:w-44",
  floatingRight:
    "float-b absolute -right-32 bottom-16 hidden w-36 rounded-2xl opacity-80 shadow-2xl ring-1 ring-white/15 sm:block xl:-right-40 xl:w-40",
  viewfinder: "viewfinder pointer-events-none absolute -inset-4 sm:-inset-7",
  phone:
    "relative aspect-[9/18] rounded-[2.6rem] bg-phone p-2 shadow-[0_40px_120px_-25px_rgba(140,82,255,.65)] ring-1 ring-white/15",
  screen: "relative h-full overflow-hidden rounded-[2.15rem] bg-black",
  video: "size-full object-cover",
  notch: "absolute top-2.5 left-1/2 h-[1.45rem] w-[5.5rem] -translate-x-1/2 rounded-full bg-black",
  recordingBar:
    "absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/60 to-transparent px-4 pt-11 pb-6 text-[11px] font-semibold tracking-wider text-white",
  recordingLabel: "flex items-center gap-1.5",
  recordingDot: "rec-blink size-2 rounded-full bg-rec",
  timecode: "font-mono tabular-nums",
  quality: "rounded border border-white/40 px-1 py-px text-[9px]",
  caption:
    "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 pt-16 pb-4",
  account: "flex items-center gap-2 text-[12px] font-semibold text-white",
  avatar: "script grid size-6 place-items-center rounded-full bg-violet text-[13px]",
  reelTitle: "mt-1.5 text-[13px] text-white/90",
  progressTrack: "mt-3 h-[3px] overflow-hidden rounded-full bg-white/25",
  progressBar: "h-full origin-left rounded-full bg-white [animation:progress_9s_linear_infinite]",
  playButton:
    "mt-3.5 flex w-full items-center justify-center gap-2 rounded-full bg-white/15 py-2.5 text-[13px] font-bold text-white backdrop-blur-md transition hover:bg-white/25",
};
