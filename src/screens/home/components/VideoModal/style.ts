export const styles = {
  content: "mx-auto",
  video:
    "mx-auto block h-[min(80svh,760px)] w-auto max-w-[92vw] rounded-[1.4rem] bg-black object-contain shadow-[0_40px_120px_-20px_rgba(140,82,255,.6)]",
  footer: "mt-4 flex items-center justify-between gap-4 text-white",
  title: "font-display text-lg font-semibold",
  instagramLink:
    "inline-flex items-center gap-1.5 text-sm font-semibold text-violet-light hover:text-white",
};

export const modalClassNames = {
  container: "p-0! bg-transparent! shadow-none!",
  close: "top-[-44px]! end-0! hover:bg-white/10!",
};

export const modalStyles = {
  mask: { backdropFilter: "blur(10px)" },
};
