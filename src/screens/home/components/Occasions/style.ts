export const styles = {
  section: "relative overflow-hidden bg-paper py-24 text-night sm:py-32",
  glow: "pointer-events-none absolute -top-40 -right-40 size-[34rem] rounded-full bg-violet/15 blur-[120px]",
  container: "container-x relative",
  list: "mt-9 grid grid-cols-2 gap-2.5 sm:mt-14 sm:gap-4 lg:grid-cols-3",
  item: "[&:nth-child(9)]:col-span-2 lg:[&:nth-child(9)]:col-span-1",
  card: "group flex h-full flex-col items-start gap-3 rounded-[1.1rem] bg-white p-4 ring-1 sm:flex-row sm:gap-4 sm:rounded-[1.4rem] sm:p-6 ring-night/6 transition duration-300 hover:-translate-y-1 hover:bg-night hover:shadow-[0_24px_60px_-24px_rgba(60,20,140,.55)] hover:ring-night",
  iconBox:
    "grid size-9 shrink-0 place-items-center rounded-xl bg-violet/12 sm:size-12 sm:rounded-2xl text-violet-dark transition group-hover:bg-violet group-hover:text-white",
  icon: "size-[18px] sm:size-[22px]",
  title:
    "block font-display text-[0.98rem] leading-tight font-bold tracking-tight transition group-hover:text-white sm:text-[1.2rem]",
  text: "mt-1 block text-[12.5px] leading-snug text-night/60 sm:text-[14.5px] sm:leading-relaxed transition group-hover:text-paper/70",
};
