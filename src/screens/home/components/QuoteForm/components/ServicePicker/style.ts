export const styles = {
  group: "grid grid-cols-2 gap-2 sm:grid-cols-4",
  option:
    "group relative flex min-h-[44px] items-center gap-2 rounded-xl border py-1.5 pr-3 pl-1.5 sm:min-h-[50px] sm:gap-2.5 sm:py-2 sm:pr-4 sm:pl-2 text-left transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet",
  optionActive: "border-violet bg-violet/10 shadow-[0_0_0_3px_rgba(140,82,255,.16)]",
  optionIdle:
    "border-field bg-white hover:-translate-y-0.5 hover:border-violet hover:bg-violet/[.04] hover:shadow-[0_10px_24px_-12px_rgba(106,53,224,.45)]",
  iconBox: "grid size-7 shrink-0 place-items-center rounded-lg transition sm:size-8",
  iconBoxActive: "bg-violet text-white",
  iconBoxIdle: "bg-paper-2 text-violet-dark group-hover:bg-violet group-hover:text-white",
  label: "text-[13.5px] leading-tight font-semibold sm:text-[15px]",
  labelActive: "text-night",
  labelIdle: "text-night/75 group-hover:text-night",
  check:
    "absolute top-1.5 right-1.5 grid size-4 place-items-center rounded-full bg-violet text-white",
};
