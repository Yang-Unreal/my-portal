import type { JSX } from "@solidjs/web";
import { omit } from "solid-js";

import { cn } from "@/lib/utils";

interface BadgeProps extends JSX.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "signal";
}

function Badge(props: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-variant={props.variant ?? "default"}
      {...omit(props, "class", "variant")}
      class={cn(
        "rounded-none border border-transparent px-1.5 py-0.5 text-xs font-semibold",
        {
          default: "bg-primary text-primary-foreground",
          secondary: "bg-secondary text-secondary-foreground",
          destructive: "bg-destructive text-destructive-foreground",
          outline: "border-input bg-background",
          signal: "bg-brand-signal text-brand-signal-foreground border-transparent",
        }[props.variant ?? "default"],
        props.class,
      )}
    />
  );
}

export { Badge };
