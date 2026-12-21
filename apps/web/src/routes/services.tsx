import { createFileRoute } from "@tanstack/solid-router";
import { For, onSettled } from "solid-js";
import { ArrowRight, Check } from "@/components/icons";
import { useInquiry } from "@/components/inquiry-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { observeSectionReveal, playHeroReveal } from "@/lib/motion";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
});

const SERVICE_PILLARS = [
  {
    code: "01",
    eyebrow: "VENDOR DISCOVERY",
    title: "Direct Sourcing & Benchmarking",
    desc: "We bypass multi-tier trading intermediaries and connect you straight with qualified tier-1 manufacturers.",
    points: [
      "Side-by-side quotes from 3+ audited factories",
      "Tooling, MOQ, and customization feasibility check",
      "Direct factory-gate (EXW) or FOB/CIF pricing clarity",
    ],
  },
  {
    code: "02",
    eyebrow: "RISK CONTROL",
    title: "Supplier Audits & Compliance",
    desc: "Every manufacturer is verified on paper and on the production floor before deposits leave your account.",
    points: [
      "Corporate registration & export-license verification",
      "Production capacity & raw-material sourcing checks",
      "EU / LATAM certification review (CE, EEC, COC)",
    ],
  },
  {
    code: "03",
    eyebrow: "ON-SITE EXECUTION",
    title: "Accompanied Factory Visits",
    desc: "Visiting China in person? We plan your complete industrial route and negotiate beside you at every stop.",
    points: [
      "Full city-to-city logistics & factory appointments",
      "Bilingual technical & commercial negotiation support",
      "Real-time sample review and contract alignment",
    ],
  },
  {
    code: "04",
    eyebrow: "QUALITY & FREIGHT",
    title: "Pre-Shipment QC & Logistics",
    desc: "From batch inspection on the line to container sealing and export customs paperwork.",
    points: [
      "Photo, video, and tolerance inspection before balance payment",
      "Container loading supervision & Ro-Ro scheduling",
      "Clean commercial invoice, packing list & B/L release",
    ],
  },
] as const;

function ServicesPage() {
  const { openInquiry } = useInquiry();
  let heroRef: HTMLElement | undefined;
  let gridRef: HTMLElement | undefined;

  onSettled(() => {
    const cleanHero = playHeroReveal(heroRef);
    const cleanGrid = observeSectionReveal(gridRef);
    return () => {
      cleanHero?.();
      cleanGrid?.();
    };
  });

  return (
    <div class="bg-canvas-sand text-ink flex min-h-dvh flex-col">
      <SiteHeader />

      <main class="mx-auto w-full max-w-[1200px] flex-1 px-5 py-14 md:px-6 md:py-20">
        <section ref={heroRef}>
          <p data-hero-item="" class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
            02 · SERVICES
          </p>
          <h1
            data-hero-item=""
            class="text-ink mt-3 max-w-3xl text-[38px] leading-[42px] tracking-[-0.01em] md:text-[48px] md:leading-[50px]"
          >
            Sourcing, audits, and on-site visits.{" "}
            <span class="text-ink-mute">Executed in person.</span>
          </h1>
          <p data-hero-item="" class="text-ink-mute mt-4 max-w-2xl text-[18px] leading-[26px]">
            From initial supplier benchmarking to accompanying your team inside Chinese factories—our
            mandate is transparent execution built on twenty years of trust.
          </p>
        </section>

        <section ref={gridRef} class="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          <For each={SERVICE_PILLARS}>
            {(service) => (
              <article
                data-reveal=""
                class="border-hairline bg-canvas flex flex-col justify-between rounded-[12px] border p-7 md:p-8"
              >
                <div>
                  <span class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
                    {service.code} · {service.eyebrow}
                  </span>
                  <h2 class="text-ink mt-2.5 text-[24px] leading-[28px]">{service.title}</h2>
                  <p class="text-ink-mute mt-2 text-[14px] leading-[20px]">{service.desc}</p>
                </div>

                <div class="border-hairline divide-hairline mt-6 divide-y border-t">
                  <For each={service.points}>
                    {(point) => (
                      <div class="flex items-center gap-2.5 py-3 text-[13px]">
                        <Check class="text-ink-mute h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span class="text-ink-secondary">{point}</span>
                      </div>
                    )}
                  </For>
                </div>
              </article>
            )}
          </For>
        </section>

        <section class="mt-10">
          <div class="bg-ink-charcoal flex flex-col justify-between gap-6 rounded-[12px] p-7 text-white md:flex-row md:items-center md:p-9">
            <div>
              <span class="bg-ramp-lime text-on-ramp-lime inline-block rounded-[6px] px-2 py-0.5 text-[11px]">
                Factory Visit Concierge
              </span>
              <h2 class="mt-3 text-[24px] leading-[28px] md:text-[28px] md:leading-[32px]">
                Planning a sourcing trip to China?
              </h2>
              <p class="mt-1.5 max-w-xl text-[14px] text-white/70">
                Tell us your target sectors and travel dates. We prepare pre-audited factory
                shortlists and accompany you personally on-site.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openInquiry()}
              class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover inline-flex shrink-0 items-center justify-center gap-1.5 rounded-[12px] px-4 py-2.5 text-[14px] transition-colors"
            >
              Arrange a Factory Visit
              <ArrowRight class="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
