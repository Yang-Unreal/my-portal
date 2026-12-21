import { createFileRoute } from "@tanstack/solid-router";
import { createMemo, createSignal, For, onSettled } from "solid-js";
import { ArrowRight, Check } from "@/components/icons";
import { useInquiry } from "@/components/inquiry-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SECTORS, type SectorId } from "@/config/site";
import { observeSectionReveal, playHeroReveal } from "@/lib/motion";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/products")({
  component: ProductsPage,
});

function ProductsPage() {
  const { openInquiry } = useInquiry();
  const [filterId, setFilterId] = createSignal<SectorId | "all">("all");
  let headerRef: HTMLElement | undefined;
  let gridRef: HTMLElement | undefined;

  onSettled(() => {
    const cleanHeader = playHeroReveal(headerRef);
    const cleanGrid = observeSectionReveal(gridRef);
    return () => {
      cleanHeader?.();
      cleanGrid?.();
    };
  });

  const visibleSectors = createMemo(() => {
    const current = filterId();
    return current === "all" ? SECTORS : SECTORS.filter((s) => s.id === current);
  });

  return (
    <div class="bg-canvas-sand text-ink flex min-h-dvh flex-col">
      <SiteHeader />

      <main class="mx-auto w-full max-w-[1200px] flex-1 px-5 py-14 md:px-6 md:py-20">
        <section ref={headerRef}>
          <p data-hero-item="" class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
            01 · PRODUCTS &amp; SECTORS
          </p>
          <h1
            data-hero-item=""
            class="text-ink mt-3 max-w-3xl text-[38px] leading-[42px] tracking-[-0.01em] md:text-[48px] md:leading-[50px]"
          >
            Six core export sectors.{" "}
            <span class="text-ink-mute">Direct from audited factories.</span>
          </h1>
          <p data-hero-item="" class="text-ink-mute mt-4 max-w-2xl text-[18px] leading-[26px]">
            Select any sector below to review sourcing scope and initiate a direct quotation or
            factory-visit request.
          </p>

          {/* Filter Strip */}
          <div data-hero-item="" class="mt-8 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setFilterId("all")}
              class={cn(
                "rounded-[8px] border px-3 py-1.5 text-[13px] transition-colors",
                filterId() === "all"
                  ? "border-ink-charcoal bg-ink-charcoal text-white"
                  : "border-hairline bg-canvas text-ink-mute hover:text-ink",
              )}
            >
              All Sectors (6)
            </button>
            <For each={SECTORS}>
              {(sector) => (
                <button
                  type="button"
                  onClick={() => setFilterId(sector.id)}
                  class={cn(
                    "rounded-[8px] border px-3 py-1.5 text-[13px] transition-colors",
                    filterId() === sector.id
                      ? "border-ink-charcoal bg-ink-charcoal text-white"
                      : "border-hairline bg-canvas text-ink-mute hover:text-ink",
                  )}
                >
                  {sector.label}
                </button>
              )}
            </For>
          </div>
        </section>

        {/* Clean Single-Layer Tiles */}
        <section ref={gridRef} class="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          <For each={visibleSectors()}>
            {(sector) => (
              <article
                data-reveal=""
                class="border-hairline bg-canvas flex flex-col justify-between rounded-[12px] border p-7 md:pt-8 md:pr-6 md:pb-8 md:pl-8"
              >
                <div>
                  <div class="flex items-center justify-between gap-3">
                    <span class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
                      {sector.code} · {sector.eyebrow}
                    </span>
                    <span class="text-ink-mute text-[12px]">{sector.leadSpec}</span>
                  </div>

                  <h2 class="text-ink mt-3 text-[24px] leading-[28px]">{sector.label}</h2>
                  <p class="text-ink-mute mt-2 text-[14px] leading-[20px]">{sector.shortDesc}</p>

                  <ul class="border-hairline divide-hairline mt-6 divide-y border-t">
                    <For each={sector.deliverables}>
                      {(item) => (
                        <li class="text-ink-secondary flex items-center gap-2.5 py-2.5 text-[13px]">
                          <Check class="text-ink-mute h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      )}
                    </For>
                  </ul>
                </div>

                <div class="border-hairline mt-4 flex items-center justify-between gap-3 border-t pt-5">
                  <div>
                    <p class="text-ink text-[13px]">{sector.previewTitle}</p>
                    <p class="text-ink-mute text-[12px]">{sector.previewMeta}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openInquiry(sector.id)}
                    class="bg-ink-charcoal hover:bg-ink-charcoal/90 inline-flex shrink-0 items-center gap-1.5 rounded-[10px] px-3.5 py-2 text-[13px] text-white transition-colors"
                  >
                    Inquire
                    <ArrowRight class="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            )}
          </For>
        </section>

        {/* Custom Sourcing Banner */}
        <section class="mt-10">
          <div class="bg-ink-charcoal flex flex-col justify-between gap-6 rounded-[12px] p-7 text-white md:flex-row md:items-center md:p-9">
            <div>
              <p class="text-[10px] tracking-[0.18px] text-white/60 uppercase">
                BESPOKE PROCUREMENT
              </p>
              <h2 class="mt-2 text-[24px] leading-[28px] md:text-[28px] md:leading-[32px]">
                Need an OEM line outside these six categories?
              </h2>
              <p class="mt-1.5 max-w-xl text-[14px] text-white/70">
                Share your target specification or Bill of Materials—our team will benchmark
                factories across China and return verified quotes.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openInquiry("custom-sourcing")}
              class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover inline-flex shrink-0 items-center justify-center gap-1.5 rounded-[12px] px-4 py-2.5 text-[14px] transition-colors"
            >
              Request Custom Sourcing
              <ArrowRight class="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
