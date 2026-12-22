import type { JSX } from "@solidjs/web";
import { omit } from "solid-js";

import { cn } from "@/lib/utils";

function Card(props: JSX.HTMLAttributes<HTMLDivElement> & { size?: "default" | "sm" }) {
  return (
    <div
      data-slot="card"
      data-size={props.size ?? "default"}
      {...omit(props, "class", "size")}
      class={cn(
        "border-border-cool bg-paper text-ink group/card flex flex-col gap-4 overflow-hidden rounded-[12px] border py-5 text-sm font-normal has-data-[slot=card-footer]:pb-0 data-[size=sm]:gap-2 data-[size=sm]:py-3",
        props.class,
      )}
    />
  );
}

function CardHeader(props: JSX.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-header"
      {...omit(props, "class")}
      class={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1.5 px-6 group-data-[size=sm]/card:px-4 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-4",
        props.class,
      )}
    />
  );
}

function CardTitle(props: JSX.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-title"
      {...omit(props, "class")}
      class={cn("text-ink text-base font-normal", props.class)}
    />
  );
}

function CardDescription(props: JSX.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-description"
      {...omit(props, "class")}
      class={cn("text-ink-mute text-xs leading-relaxed font-normal", props.class)}
    />
  );
}

function CardAction(props: JSX.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-action"
      {...omit(props, "class")}
      class={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", props.class)}
    />
  );
}

function CardContent(props: JSX.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-content"
      {...omit(props, "class")}
      class={cn("px-6 group-data-[size=sm]/card:px-4", props.class)}
    />
  );
}

function CardFooter(props: JSX.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-footer"
      {...omit(props, "class")}
      class={cn(
        "border-border-cool flex items-center border-t px-6 py-4 group-data-[size=sm]/card:px-4 group-data-[size=sm]/card:py-3",
        props.class,
      )}
    />
  );
}

export { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
