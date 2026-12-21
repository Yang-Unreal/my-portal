import { createFileRoute, Link } from "@tanstack/solid-router";
import { For } from "solid-js";

import { BrandLogo } from "@/components/brand-logo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/design")({
  component: DesignPage,
});

const swatches = [
  {
    name: "Canvas Sand",
    hex: "#F4F2F0",
    token: "--canvas-sand",
    className: "bg-canvas-sand border border-hairline",
  },
  {
    name: "Canvas White",
    hex: "#FFFFFF",
    token: "--canvas",
    className: "bg-canvas border border-hairline",
  },
  {
    name: "Ramp Lime",
    hex: "#E4F222",
    token: "--ramp-lime",
    className: "bg-ramp-lime",
  },
  {
    name: "Ink Primary",
    hex: "#0C0A08",
    token: "--ink",
    className: "bg-ink",
  },
  {
    name: "Ink Charcoal",
    hex: "#1A1919",
    token: "--ink-charcoal",
    className: "bg-ink-charcoal",
  },
  {
    name: "Ink Muted",
    hex: "#6D6C6B",
    token: "--ink-mute",
    className: "bg-ink-mute",
  },
  {
    name: "Hairline",
    hex: "#DFDDDB",
    token: "--hairline",
    className: "bg-hairline",
  },
];

const atmospheres = [
  { name: "Midnight", className: "bg-atmosphere-midnight" },
  { name: "Dusk", className: "bg-atmosphere-dusk" },
  { name: "Daylight", className: "bg-atmosphere-daylight" },
  { name: "Solar", className: "bg-atmosphere-solar" },
  { name: "Blaze", className: "bg-atmosphere-blaze" },
];

function DesignPage() {
  return (
    <div class="bg-canvas-sand text-ink flex min-h-dvh flex-col">
      <div class="bg-canvas-sand border-hairline border-b px-6 py-4">
        <div class="mx-auto flex max-w-[1200px] items-center justify-between">
          <div class="flex items-center gap-3">
            <Link to="/">
              <BrandLogo class="text-ink h-auto w-28" />
            </Link>
            <span class="text-ink-mute text-[12px]">Design System · Ramp Inspired</span>
          </div>
          <Link to="/" class="text-ink-secondary hover:text-ink text-[13px]">
            ← Back to Home
          </Link>
        </div>
      </div>

      <main class="mx-auto w-full max-w-[1200px] px-6 py-12">
        <h1 class="text-ink text-[40px] leading-[42px] tracking-[-0.01em]">
          Liming Design Tokens. <span class="text-ink-mute">Weight 400 discipline.</span>
        </h1>

        <section class="mt-10">
          <h2 class="text-ink-mute mb-4 text-[10px] tracking-[0.18px] uppercase">
            Color Palette
          </h2>
          <div class="grid grid-cols-2 gap-4 md:grid-cols-4">
            <For each={swatches}>
              {(item) => (
                <Card size="sm" class="p-4">
                  <CardHeader class="px-0">
                    <CardTitle class="flex items-center gap-2.5 text-[15px]">
                      <span class={["h-7 w-7 shrink-0 rounded-[8px]", item.className]} />
                      {item.name}
                    </CardTitle>
                    <CardDescription>{item.hex}</CardDescription>
                  </CardHeader>
                  <CardContent class="px-0">
                    <p class="text-ink-mute font-mono text-[12px]">{item.token}</p>
                  </CardContent>
                </Card>
              )}
            </For>
          </div>
        </section>

        <section class="mt-12">
          <h2 class="text-ink-mute mb-4 text-[10px] tracking-[0.18px] uppercase">
            Five Atmospheric Gradients (Tile Interiors Only)
          </h2>
          <div class="grid grid-cols-2 gap-4 sm:grid-cols-5">
            <For each={atmospheres}>
              {(item) => (
                <div class="border-hairline bg-canvas rounded-[12px] border p-3">
                  <div class={["h-24 w-full rounded-[8px]", item.className]} />
                  <p class="text-ink mt-2.5 text-[13px]">{item.name}</p>
                </div>
              )}
            </For>
          </div>
        </section>
      </main>
    </div>
  );
}
