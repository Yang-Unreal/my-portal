import type { JSX } from "@solidjs/web";
import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import { omit } from "solid-js";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "focus-visible:border-ring focus-visible:ring-ring/40 aria-invalid:ring-destructive/20 aria-invalid:border-destructive group/button inline-flex shrink-0 items-center justify-center rounded-[12px] border border-transparent bg-clip-padding text-sm font-normal whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none select-none focus-visible:ring-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-ink-charcoal text-white hover:bg-ink-charcoal/90",
        ramp: "bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover",
        signal: "bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover",
        outline:
          "border-hairline bg-canvas text-ink hover:border-ink/30 hover:bg-canvas-hover/50",
        secondary: "bg-canvas-hover text-ink hover:bg-canvas-hover/80",
        ghost: "text-ink-mute hover:bg-canvas-hover/70 hover:text-ink",
        destructive:
          "bg-destructive/10 hover:bg-destructive/20 text-destructive focus-visible:border-destructive/40",
        link: "text-ink-secondary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 gap-1.5 px-3.5 text-sm",
        chip: "gap-1.5 px-3 py-2 text-sm",
        xs: "h-6 gap-1 rounded-[8px] px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1 rounded-[10px] px-3 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-11 gap-2 px-5 text-sm",
        icon: "size-9",
        "icon-xs": "size-6 rounded-[8px] [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-7 rounded-[10px]",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonProps = JSX.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

function Button(props: ButtonProps) {
  return (
    <button
      type="button"
      data-slot="button"
      {...omit(props, "class", "variant", "size")}
      class={cn(
        buttonVariants({ variant: props.variant, size: props.size, className: props.class }),
      )}
    />
  );
}

export { Button, buttonVariants };
