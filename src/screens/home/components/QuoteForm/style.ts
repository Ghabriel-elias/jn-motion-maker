export const styles = {
  section: "relative bg-night py-10 sm:py-20 lg:scroll-mt-[-80px]",
  container: "container-x relative",
  card: "grid overflow-hidden rounded-[1.75rem] bg-white shadow-[0_40px_100px_-30px_rgba(140,82,255,.45)] ring-1 ring-white/10 lg:grid-cols-[.72fr_1.28fr]",
  panel:
    "film-grain relative overflow-hidden bg-[radial-gradient(130%_150%_at_0%_0%,#8c52ff_0%,#4b2a99_50%,#1a0f3a_100%)] px-5 py-4 text-white sm:px-9 lg:py-8",
  panelGlow:
    "pointer-events-none absolute -right-12 -bottom-16 size-60 rounded-full bg-violet-light/30 blur-3xl",
  panelContent: "relative flex h-full flex-col",
  title: "text-[1.75rem] leading-[1] sm:text-[2.9rem]",
  titleScript: "script font-normal text-lilac",
  perks: "mt-7 space-y-3 max-lg:hidden",
  perk: "flex items-center gap-3 text-[15px] font-medium text-white/90",
  perkIcon:
    "grid size-8 shrink-0 place-items-center rounded-full bg-white/12 text-lilac ring-1 ring-white/25",
  panelFooter: "mt-auto flex items-center justify-between gap-4 pt-8 max-lg:hidden",
  availability:
    "inline-flex items-center gap-2.5 rounded-full bg-black/25 px-4 py-2 text-[13px] font-semibold",
  availabilityDot: "size-2 rounded-full bg-online",
  form: "px-4 pt-5 pb-4 sm:px-8 sm:pt-6 sm:pb-5 [&_.ant-form-item-label>label]:h-auto!",
  fields: "grid gap-x-4 sm:grid-cols-2",
  fieldIcon: "mr-1 size-[18px] text-violet-dark",
  fullWidth: "w-full",
  footer: "mt-1 flex flex-col-reverse items-center gap-3 sm:flex-row sm:justify-between",
  privacy: "text-center text-[13px] leading-relaxed text-night/50 sm:text-left",
  privacyIcon: "mr-1 -mt-0.5 inline size-3.5",
  submit:
    "h-11 shrink-0 border-0 bg-whats px-6 text-[15px] font-bold text-white shadow-md shadow-whats/30 hover:bg-whats-hover! hover:text-white! max-sm:w-full",
};
