import { createFileRoute } from "@tanstack/solid-router";
import { For, onSettled } from "solid-js";
import { useInquiry } from "@/components/inquiry-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { observeSectionReveal, playHeroReveal } from "@/lib/motion";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

const MILESTONES = [
  {
    period: "2006 — 2012",
    title: "Direct Export Foundation",
    detail:
      "Established on-the-ground sourcing operations in China to help European distributors bypass layered middlemen and secure direct factory allocations.",
  },
  {
    period: "2013 — 2019",
    title: "Industrial & LATAM Expansion",
    detail:
      "Expanded into construction machinery, commercial furniture, and two-wheeler assembly programs serving high-growth importers across South America.",
  },
  {
    period: "2020 — PRESENT",
    title: "EV Mobility & Modular Scale",
    detail:
      "Scaled dedicated OEM sourcing desks for electric vehicles, motorcycles, and export-ready modular housing with full port-to-port quality oversight.",
  },
] as const;

const PRINCIPLES = [
  {
    label: "Family Accountability",
    copy: "Long-term repeat partnerships built on transparent terms—never one-off transactional brokering.",
  },
  {
    label: "Zero Hidden Layers",
    copy: "You know the manufacturer, the audit findings, and the exact factory-gate cost structure.",
  },
  {
    label: "Regional Fluency",
    copy: "Two decades navigating European compliance standards and South American import logistics.",
  },
] as const;

function AboutPage() {
  const { openInquiry } = useInquiry();
  let heroRef: HTMLElement | undefined;
  let bodyRef: HTMLElement | undefined;

  onSettled(() => {
    const cleanHero = playHeroReveal(heroRef);
    const cleanBody = observeSectionReveal(bodyRef);
    return () => {
      cleanHero?.();
      cleanBody?.();
    };
  });

  return (
    <div class="bg-paper text-ink flex min-h-dvh flex-col">
      <SiteHeader />

      <main class="mx-auto w-full max-w-[1440px] flex-1 px-5 pt-14 md:px-10 md:pt-20 xl:px-16">
        <section ref={heroRef}>
          <p data-hero-item="" class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
            03 · ABOUT LIMING
          </p>
          <h1
            data-hero-item=""
            class="text-ink mt-3 max-w-3xl text-[40px] leading-[42px] tracking-[-0.01em] md:text-[56px] md:leading-[58px]"
          >
            Trusted like family.{" "}
            <span class="text-ink-mute">Bridging China and global buyers since 2006.</span>
          </h1>
          <p data-hero-item="" class="text-ink-mute mt-4 max-w-2xl text-[18px] leading-[24px]">
            For twenty years, Liming has acted as the dedicated China desk for importers across
            Europe and South America—combining local factory fluency with honest commercial
            execution.
          </p>
        </section>

        <section ref={bodyRef} class="mt-12 space-y-6">
          <div data-reveal="" class="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div class="border-hairline bg-stone rounded-[12px] border p-7">
              <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">ESTABLISHED</p>
              <p class="text-ink mt-2 text-[40px] leading-[42px] tracking-[-0.01em]">2006</p>
              <p class="text-ink-mute mt-2 text-[14px]">
                Continuous China sourcing &amp; export operations
              </p>
            </div>
            <div class="border-hairline bg-stone rounded-[12px] border p-7">
              <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">CORE REGIONS</p>
              <p class="text-ink mt-2 text-[40px] leading-[42px] tracking-[-0.01em]">EU &amp; LATAM</p>
              <p class="text-ink-mute mt-2 text-[14px]">
                Dedicated lanes to European and South American ports
              </p>
            </div>
            <div class="border-hairline bg-stone rounded-[12px] border p-7">
              <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">VERTICALS</p>
              <p class="text-ink mt-2 text-[40px] leading-[42px] tracking-[-0.01em]">6 Sectors</p>
              <p class="text-ink-mute mt-2 text-[14px]">
                Autos, motorcycles, machinery, furniture, modular &amp; OEM
              </p>
            </div>
          </div>

          <div data-reveal="" class="grid grid-cols-1 gap-6 md:grid-cols-3">
            <For each={MILESTONES}>
              {(item) => (
                <article class="border-hairline bg-stone rounded-[12px] border p-7">
                  <span class="bg-paper border-hairline text-ink inline-block rounded-[6px] border px-2.5 py-0.5 text-[11px]">
                    {item.period}
                  </span>
                  <h2 class="text-ink mt-4 text-[22px] leading-[26px]">{item.title}</h2>
                  <p class="text-ink-mute mt-2 text-[14px] leading-[20px]">{item.detail}</p>
                </article>
              )}
            </For>
          </div>

          <div data-reveal="" class="border-hairline bg-stone rounded-[12px] border p-8 md:p-10">
            <div class="border-hairline flex flex-col justify-between gap-4 border-b pb-6 md:flex-row md:items-end">
              <div>
                <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
                  HOW WE WORK
                </p>
                <h2 class="text-ink mt-2 text-[28px] leading-[32px]">
                  Three principles behind every container.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => openInquiry()}
                class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover inline-flex h-[43px] w-fit items-center rounded-[6px] px-4 text-[15px] transition-colors duration-300"
              >
                Work with our team
              </button>
            </div>

            <div class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              <For each={PRINCIPLES}>
                {(p) => (
                  <div>
                    <h3 class="text-ink text-[18px] leading-[24px]">{p.label}</h3>
                    <p class="text-ink-mute mt-1.5 text-[14px] leading-[20px]">{p.copy}</p>
                  </div>
                )}
              </For>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
