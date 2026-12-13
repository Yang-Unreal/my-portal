import { createFileRoute } from "@tanstack/solid-router";
import { For } from "solid-js";

import { BrandLogo } from "@/components/brand-logo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/design")({
  component: DesignPage,
});

const swatches = [
  {
    name: "Brand Chalk",
    hex: "#F4F4ED",
    token: "--brand-chalk",
    className: "bg-brand-chalk text-brand-visor",
  },
  {
    name: "Pure White",
    hex: "#FFFFFF",
    token: "white",
    className: "bg-white text-brand-visor border border-border",
  },
  {
    name: "Paddock Olive",
    hex: "#282C20",
    token: "--brand-olive",
    className: "bg-brand-olive text-brand-chalk",
  },
  {
    name: "Visor Black",
    hex: "#111112",
    token: "--brand-visor",
    className: "bg-brand-visor text-brand-chalk",
  },
  {
    name: "Signal Lemon",
    hex: "#D2FF00",
    token: "--brand-signal",
    className: "bg-brand-signal text-brand-signal-foreground",
  },
  {
    name: "Moss Lemon",
    hex: "#B2C73A",
    token: "--brand-moss",
    className: "bg-brand-moss text-brand-visor",
  },
  {
    name: "Olive Accent",
    hex: "#4B5700",
    token: "--brand-olive-accent",
    className: "bg-brand-olive-accent text-brand-chalk",
  },
];

type Swatch = (typeof swatches)[number];

function SwatchCard(props: { item: Swatch }) {
  return (
    <Card class="p-4">
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          <span class={["h-8 w-8 rounded-none", props.item.className]} />
          {props.item.name}
        </CardTitle>
        <CardDescription>{props.item.hex}</CardDescription>
      </CardHeader>
      <CardContent>
        <p class="text-muted-foreground font-mono text-xs">{props.item.token}</p>
      </CardContent>
    </Card>
  );
}

function DesignPage() {
  return (
    <div class="bg-background text-foreground flex flex-col">
      <div class="bg-background border-border border-b px-6 py-3">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <BrandLogo width={120} height={25} />
            <span class="text-xs font-medium tracking-wider">Design System · Lando</span>
          </div>
        </div>
      </div>

      <div class="p-6">
        <h1 class="mb-6 text-2xl font-semibold">Design System</h1>

        <section class="mb-8">
          <h2 class="mb-4 text-lg font-semibold">Color Palette</h2>
          <div class="grid grid-cols-2 gap-4 md:grid-cols-4">
            <For each={swatches}>{(item) => <SwatchCard item={item} />}</For>
          </div>
        </section>
      </div>
    </div>
  );
}
