import type { ReactNode } from "react";

import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/utils/classNames";

type SectionHeadingProps = {
  kicker: string;
  title: ReactNode;
  sub?: ReactNode;
  light?: boolean;
  align?: "left" | "center";
};

export function SectionHeading({
  kicker,
  title,
  sub,
  light = false,
  align = "left",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <Reveal className={cn("max-w-2xl", centered && "mx-auto text-center")}>
      <p
        className={cn(
          "kicker flex items-center gap-3",
          centered && "justify-center",
          light ? "text-violet-dark" : "text-violet-light",
        )}
      >
        <span className="relative grid size-2 place-items-center" aria-hidden="true">
          <span className="size-2 rounded-full bg-rec" />
        </span>
        {kicker}
      </p>
      <h2
        className={cn(
          "mt-3 text-[1.85rem] leading-[1.04] sm:mt-4 sm:text-[3.4rem]",
          light ? "text-night" : "text-white",
        )}
      >
        {title}
      </h2>
      {sub && (
        <p
          className={cn(
            "mt-3.5 text-[15px] leading-relaxed sm:mt-5 sm:text-lg",
            light ? "text-night/70" : "text-paper/65",
          )}
        >
          {sub}
        </p>
      )}
    </Reveal>
  );
}
