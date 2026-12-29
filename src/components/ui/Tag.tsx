import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface TagProps {
  children: ReactNode;
  variant?: "default" | "teal" | "outline";
  className?: string;
}

export function Tag({ children, variant = "default", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variant === "default" &&
          "bg-slate-100 text-slate-700 dark:bg-navy-800 dark:text-slate-300",
        variant === "teal" &&
          "bg-teal/15 text-teal-600 ring-1 ring-teal/30 dark:text-teal-400",
        variant === "outline" &&
          "border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300",
        className
      )}
    >
      {children}
    </span>
  );
}
