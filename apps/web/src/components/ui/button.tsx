import type { JSX } from "@solidjs/web";
import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import { omit } from "solid-js";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "focus-visible:border-ring focus-visible:ring-ring/40 aria-invalid:ring-destructive/20 aria-invalid:border-destructive group/button inline-flex shrink-0 items-center justify-center rounded-[6px] border border-transparent bg-clip-padding text-[14px] font-normal whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] outline-none select-none focus-visible:ring-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-ink-charcoal text-white hover:bg-[#212121]/80",
        ramp: "bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover",
        signal: "bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover",
        stone: "bg-stone text-ink hover:bg-stone-hover",
        outline: "border-border-warm bg-paper text-ink hover:bg-stone",
        secondary: "bg-stone text-ink hover:bg-stone-hover",
        ghost: "text-ink-mute hover:bg-stone hover:text-ink",
        destructive:
          "bg-destructive/10 hover:bg-destructive/20 text-destructive focus-visible:border-destructive/40",
        link: "text-ink-mute hover:text-ink underline-offset-4 hover:underline",
      },
      size: {
        default: "h-[43px] gap-1.5 px-4 text-[15px]",
        nav: "h-[34px] gap-1.5 px-3.5 text-[14px]",
        hero: "h-[52px] gap-2 rounded-[8px] px-5 text-[16px]",
        xs: "h-6 gap-1 rounded-[6px] px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1 rounded-[6px] px-3 text-[13px] [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-[51px] gap-2 px-5 text-[16px]",
        icon: "size-9",
        "icon-xs": "size-6 rounded-[6px] [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-7 rounded-[6px]",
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
