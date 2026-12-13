import { createFileRoute } from "@tanstack/solid-router";
import { For } from "solid-js";
import { ArrowRight } from "@/components/icons";
import { useInquiry } from "@/components/inquiry-provider";
import { SiteHeader } from "@/components/site-header";
import { SECTORS } from "@/config/site";

export const Route = createFileRoute("/products")({
  component: ProductsPage,
});

function ProductsPage() {
  const { openInquiry } = useInquiry();

  return (
    <div class="bg-brand-chalk text-brand-visor flex min-h-dvh flex-col">
      <SiteHeader />
      <main class="mx-auto w-full max-w-[1440px] flex-1 px-5 py-12 md:px-6 md:py-16">
        <p class="text-muted-foreground text-xs tracking-[0.14em] uppercase">
          01 / PRODUCTS &amp; SECTORS
        </p>
        <h1 class="font-display text-brand-visor mt-3 text-4xl leading-[0.95] font-extrabold tracking-[-0.02em] uppercase md:text-6xl">
          SIX CORE EXPORT SECTORS
        </h1>
        <div class="border-brand-visor/12 mt-10 grid grid-cols-1 border-t border-l sm:grid-cols-2 lg:grid-cols-3">
          <For each={SECTORS}>
            {(sector) => (
              <div class="border-brand-visor/12 flex flex-col justify-between border-r border-b p-6 md:p-8">
                <div>
                  <span class="text-muted-foreground font-mono text-xs">{sector.code}</span>
                  <h2 class="font-display mt-3 text-2xl font-bold uppercase">{sector.label}</h2>
                  <p class="text-brand-visor/70 mt-2 text-sm leading-relaxed">{sector.shortDesc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => openInquiry(sector.id)}
                  class="text-brand-visor hover:text-brand-olive-accent mt-6 inline-flex w-fit items-center gap-1.5 text-xs font-semibold tracking-wide uppercase transition-colors"
                >
                  Inquire {sector.label}
                  <ArrowRight class="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </For>
        </div>
      </main>
    </div>
  );
}
