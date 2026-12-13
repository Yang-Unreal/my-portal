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
        "ring-foreground/10 bg-card text-card-foreground group/card flex flex-col gap-4 overflow-hidden rounded-none py-4 text-xs/relaxed ring-1 has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:gap-2 data-[size=sm]:py-3 data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-none *:[img:last-child]:rounded-none",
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
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-none px-4 group-data-[size=sm]/card:px-3 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-4 group-data-[size=sm]/card:[.border-b]:pb-3",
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
      class={cn("text-sm font-medium group-data-[size=sm]/card:text-sm", props.class)}
    />
  );
}

function CardDescription(props: JSX.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-description"
      {...omit(props, "class")}
      class={cn("text-muted-foreground text-xs/relaxed", props.class)}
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
      class={cn("px-4 group-data-[size=sm]/card:px-3", props.class)}
    />
  );
}

function CardFooter(props: JSX.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="card-footer"
      {...omit(props, "class")}
      class={cn(
        "flex items-center rounded-none border-t p-4 group-data-[size=sm]/card:p-3",
        props.class,
      )}
    />
  );
}

export { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
