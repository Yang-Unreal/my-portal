import { createFileRoute, Link } from "@tanstack/solid-router";
import { For } from "solid-js";

import { BrandLogo } from "@/components/brand-logo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/design")({
  component: DesignPage,
});

const swatches = [
  {
    name: "Paper White",
    hex: "#FFFFFF",
    token: "--paper",
    className: "bg-paper border border-hairline",
  },
  {
    name: "Warm Stone",
    hex: "#F4F2F0",
    token: "--stone",
    className: "bg-stone border border-hairline",
  },
  {
    name: "Ramp Lime",
    hex: "#E4F222",
    token: "--ramp-lime",
    className: "bg-ramp-lime",
  },
  {
    name: "Lime Hover",
    hex: "#F5FF78",
    token: "--ramp-lime-hover",
    className: "bg-ramp-lime-hover",
  },
  {
    name: "Ink Primary",
    hex: "#0C0A08",
    token: "--ink",
    className: "bg-ink",
  },
  {
    name: "Surface Dark",
    hex: "#1A1919",
    token: "--ink-charcoal",
    className: "bg-ink-charcoal",
  },
  {
    name: "Ink Muted (60%)",
    hex: "#6D6C6B",
    token: "--ink-mute",
    className: "bg-ink-mute",
  },
  {
    name: "Warm Border",
    hex: "#D2CECB",
    token: "--border-warm",
    className: "bg-border-warm",
  },
];

function DesignPage() {
  return (
    <div class="bg-paper text-ink flex min-h-dvh flex-col">
      <div class="bg-paper border-hairline border-b px-6 py-4">
        <div class="mx-auto flex max-w-[1440px] items-center justify-between md:px-4 xl:px-10">
          <div class="flex items-center gap-3">
            <Link to="/">
              <BrandLogo class="text-ink h-auto w-28" />
            </Link>
            <span class="text-ink-mute text-[12px]">Design System · Live Ramp Parity</span>
          </div>
          <Link to="/" class="text-ink-mute hover:text-ink text-[13px]">
            ← Back to Home
          </Link>
        </div>
      </div>

      <main class="mx-auto w-full max-w-[1440px] px-6 py-12 md:px-10 xl:px-16">
        <h1 class="text-ink text-[40px] leading-[42px] tracking-[-0.01em]">
          Liming Design Tokens. <span class="text-ink-mute">Pure white canvas, warm stone tiles.</span>
        </h1>

        <section class="mt-10">
          <h2 class="text-ink-mute mb-4 text-[10px] tracking-[0.18px] uppercase">
            Verified Live Palette
          </h2>
          <div class="grid grid-cols-2 gap-4 md:grid-cols-4">
            <For each={swatches}>
              {(item) => (
                <Card size="sm" class="bg-stone border-hairline p-4">
                  <CardHeader class="px-0">
                    <CardTitle class="flex items-center gap-2.5 text-[15px]">
                      <span class={["h-7 w-7 shrink-0 rounded-[6px]", item.className]} />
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
      </main>
    </div>
  );
}
