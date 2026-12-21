import type { JSX } from "@solidjs/web";
import { omit } from "solid-js";

import { cn } from "@/lib/utils";

interface BadgeProps extends JSX.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "signal" | "ramp";
}

function Badge(props: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-variant={props.variant ?? "default"}
      {...omit(props, "class", "variant")}
      class={cn(
        "inline-flex items-center rounded-[8px] border border-transparent px-2 py-0.5 text-[12px] font-normal",
        {
          default: "bg-ink-charcoal text-white",
          secondary: "bg-canvas-hover text-ink-secondary",
          destructive: "bg-destructive text-destructive-foreground",
          outline: "border-hairline bg-canvas text-ink",
          signal: "bg-ramp-lime text-on-ramp-lime border-transparent",
          ramp: "bg-ramp-lime text-on-ramp-lime border-transparent",
        }[props.variant ?? "default"],
        props.class,
      )}
    />
  );
}

export { Badge };
