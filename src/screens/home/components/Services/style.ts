export const styles = {
  section: "relative bg-night py-16 sm:py-32",
  container: "container-x",
  heading: "flex flex-col justify-between gap-6 lg:flex-row lg:items-end",
  sparkles: "lg:pb-2",
  rail: "no-scrollbar mt-9 flex snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-hidden overscroll-x-contain [margin-inline:calc(50%-50vw)] [scroll-padding-inline:1.25rem] px-5 pb-2 sm:mx-0 sm:mt-14 sm:px-0 md:grid md:snap-none md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0",
  slide: "h-full w-[82%] shrink-0 snap-start sm:w-[60%] md:w-auto",
  card: "group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-night-2 ring-1 ring-white/8 transition duration-500 sm:rounded-[2rem] hover:-translate-y-1.5 hover:ring-violet/60 hover:shadow-[0_30px_80px_-30px_rgba(140,82,255,.6)]",
  media: "relative aspect-[16/10] overflow-hidden md:aspect-[4/4.2]",
  image: "size-full object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.06]",
  imageShade: "absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-night-2",
  format:
    "absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-black/45 px-3 py-1 text-[10px] sm:top-5 sm:left-5 sm:px-3.5 sm:py-1.5 sm:text-[10.5px] font-bold tracking-[0.18em] text-white uppercase backdrop-blur-md",
  formatDot: "size-1.5 rounded-full bg-rec",
  number:
    "script absolute top-2 right-4 text-[2.4rem] leading-none text-white/85 sm:top-3 sm:right-5 sm:text-[3.2rem]",
  body: "relative -mt-10 flex flex-1 flex-col px-5 pb-6 sm:-mt-16 sm:px-7 sm:pb-8",
  title: "text-[1.65rem] leading-none text-white sm:text-[2.35rem]",
  titleScript: "script text-violet-light",
  text: "mt-3 text-[14.5px] leading-relaxed text-paper/68 sm:mt-4 sm:text-base",
  points: "mt-auto space-y-2 pt-4 sm:space-y-2.5 sm:pt-6",
  point: "flex items-start gap-2.5 text-[13.5px] font-medium text-paper/85 sm:text-[14.5px]",
  check:
    "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-violet/20 text-violet-light",
};
