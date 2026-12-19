import { cn } from "@/utils/classNames";

type SparklesProps = {
  className?: string;
};

export const SPARKLE_PATH =
  "M10 0c.7 5.4 4.6 9.3 10 10-5.4.7-9.3 4.6-10 10-.7-5.4-4.6-9.3-10-10C5.4 9.3 9.3 5.4 10 0z";

export function Sparkles({ className }: SparklesProps) {
  return (
    <span className={cn("inline-flex gap-2 text-spark", className)} aria-hidden="true">
      {[0, 1, 2].map((index) => (
        <svg key={index} viewBox="0 0 20 20" className="size-3.5 fill-current">
          <path d={SPARKLE_PATH} />
        </svg>
      ))}
    </span>
  );
}
