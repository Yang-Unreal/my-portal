import type * as React from "react";

import { cn } from "@/lib/utils";

interface BadgeProps extends React.ComponentProps<"span"> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "signal";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-variant={variant}
      className={cn(
        "rounded-none border border-transparent px-1.5 py-0.5 text-xs font-semibold",
        {
          default: "bg-primary text-primary-foreground",
          secondary: "bg-secondary text-secondary-foreground",
          destructive: "bg-destructive text-destructive-foreground",
          outline: "border-input bg-background",
          signal: "bg-brand-signal text-brand-signal-foreground border-transparent",
        }[variant],
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
