import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "default" | "cyan" | "amber" | "emerald" | "rose";
};

const tones: Record<NonNullable<BadgeProps["tone"]>, string> = {
  default: "border-border bg-background/70 text-muted-foreground",
  cyan: "border-cyan-400/30 bg-cyan-400/10 text-cyan-700 dark:text-cyan-200",
  amber: "border-amber-400/30 bg-amber-400/10 text-amber-700 dark:text-amber-200",
  emerald: "border-emerald-400/30 bg-emerald-400/10 text-emerald-700 dark:text-emerald-200",
  rose: "border-rose-400/30 bg-rose-400/10 text-rose-700 dark:text-rose-200",
};

export function Badge({ className, tone = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
