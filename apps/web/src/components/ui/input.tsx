import type { JSX } from "@solidjs/web";
import { omit } from "solid-js";

import { cn } from "@/lib/utils";

function Input(props: JSX.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type={props.type ?? "text"}
      data-slot="input"
      {...omit(props, "class", "type")}
      class={cn(
        "border-hairline bg-canvas text-ink placeholder:text-ink-mute-2 focus-visible:border-ink aria-invalid:border-destructive disabled:bg-canvas-hover/50 h-9 w-full min-w-0 rounded-[10px] border px-3 py-1.5 text-sm font-normal transition-colors outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        props.class,
      )}
    />
  );
}

export { Input };
