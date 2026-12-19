import type { ElementType, ReactNode } from "react";

import { useInView } from "@/hooks/useInView";
import { cn } from "@/utils/classNames";

type RevealProps = {
  as?: ElementType;
  className?: string;
  delay?: 0 | 1 | 2 | 3;
  children: ReactNode;
};

export function Reveal({ as: Tag = "div", className, delay = 0, children }: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>({
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px",
  });

  return (
    <Tag
      ref={ref}
      data-in={inView ? "" : undefined}
      className={cn("reveal", delay > 0 && `reveal-delay-${delay}`, className)}
    >
      {children}
    </Tag>
  );
}
