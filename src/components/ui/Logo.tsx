import { colors } from "@/style/theme";
import { cn } from "@/utils/classNames";

type LogoProps = {
  size?: "md" | "lg";
};

export function Logo({ size = "md" }: LogoProps) {
  const large = size === "lg";

  return (
    <span className={cn("inline-flex items-center leading-none", large ? "gap-3.5" : "gap-3")}>
      <span
        className={cn(
          "relative grid shrink-0 place-items-center rounded-full",
          large ? "size-14" : "size-11",
        )}
      >
        <svg viewBox="0 0 48 48" className="absolute inset-0 size-full" aria-hidden="true">
          <defs>
            <linearGradient id="jn-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ddd0ff" />
              <stop offset="1" stopColor={colors.violet} />
            </linearGradient>
          </defs>
          <circle
            cx="24"
            cy="24"
            r="22"
            fill="none"
            stroke="url(#jn-ring)"
            strokeWidth="1.4"
            strokeDasharray="118 20"
            strokeLinecap="round"
            transform="rotate(-62 24 24)"
          />
        </svg>
        <span
          className={cn(
            "script relative -mt-0.5 text-white",
            large ? "text-[1.9rem]" : "text-[1.5rem]",
          )}
        >
          JN
        </span>
      </span>
      <span className="flex flex-col">
        <span
          className={cn(
            "font-display font-bold tracking-[0.2em] text-white",
            large ? "text-[1.15rem]" : "text-[0.95rem]",
          )}
        >
          MOTION MAKER
        </span>
        <span
          className={cn(
            "mt-1 font-sans font-semibold tracking-[0.24em] text-violet-light",
            large ? "text-[0.62rem]" : "text-[0.52rem]",
          )}
        >
          STORYMAKER · VIDEOMAKER
        </span>
      </span>
    </span>
  );
}
