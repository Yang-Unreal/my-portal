import { createFileRoute, Link } from "@tanstack/solid-router";
import { createSignal, For, onSettled } from "solid-js";
import { ArrowRight, Check, MessageCircle } from "@/components/icons";
import { useInquiry } from "@/components/inquiry-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { buildWhatsAppUrl, SECTORS } from "@/config/site";
import { observeSectionReveal, playHeroReveal } from "@/lib/motion";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Direct Factory Matching",
    summary: "Shortlist audited manufacturers without trading-company markups.",
    badge: "48h Turnaround",
    turnaround: "2–3 Business Days",
    checklist: [
      "Direct comparison across 3+ vetted OEM factories",
      "Transparent EXW / FOB / CIF unit pricing breakdown",
      "Technical spec & regional compliance pre-screening",
    ],
  },
  {
    step: "02",
    title: "Supplier & Compliance Audits",
    summary: "Verify capacity, export licenses, and quality history before deposits move.",
    badge: "On-Site Verified",
    turnaround: "3–5 Business Days",
    checklist: [
      "Business license, tax standing & export permit verification",
      "Factory floor capacity, tooling & QA workflow inspection",
      "CE, EEC, or destination-port documentation check",
    ],
  },
  {
    step: "03",
    title: "Accompanied Factory Visits",
    summary: "Fly in with confidence—our bilingual team handles scheduling and escorting.",
    badge: "In-Person Desk",
    turnaround: "Custom Itinerary",
    checklist: [
      "Door-to-door factory itinerary across industrial hubs",
      "Bilingual commercial negotiation at the factory table",
      "Live sample sign-off and production line walkthroughs",
    ],
  },
  {
    step: "04",
    title: "QC, Consolidation & Export",
    summary: "Pre-shipment inspection, container loading supervision, and customs handoff.",
    badge: "Port Ready",
    turnaround: "Per Shipment",
    checklist: [
      "Batch load testing & photo/video pre-shipment sign-off",
      "Mixed-SKU container consolidation & Ro-Ro booking",
      "Bill of lading, CO & commercial invoice accuracy review",
    ],
  },
] as const;

function HomeComponent() {
  const { openInquiry } = useInquiry();
  const [heroEmail, setHeroEmail] = createSignal("");
  const [activeStep, setActiveStep] = createSignal(0);

  let heroRef: HTMLElement | undefined;
  let pageRef: HTMLDivElement | undefined;

  onSettled(() => {
    const cleanHero = playHeroReveal(heroRef);
    const cleanSections = observeSectionReveal(pageRef);
    return () => {
      cleanHero?.();
      cleanSections?.();
    };
  });

  const handleHeroSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    openInquiry({ email: heroEmail().trim() });
  };

  const currentStep = () => WORKFLOW_STEPS[activeStep()] ?? WORKFLOW_STEPS[0];

  return (
    <div ref={pageRef} class="bg-canvas-sand text-ink flex min-h-dvh flex-col overflow-x-clip">
      <SiteHeader />

      <main class="flex-1">
        {/* Band 1: Editorial Hero */}
        <section
          ref={heroRef}
          class="mx-auto w-full max-w-[1200px] px-5 pt-14 pb-16 md:px-6 md:pt-20 md:pb-24"
        >
          <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <div class="lg:col-span-7">
              <p data-hero-item="" class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
                CHINA SOURCING &amp; EXPORT · SINCE 2006
              </p>

              <h1
                data-hero-item=""
                class="text-ink mt-4 text-[40px] leading-[42px] tracking-[-0.01em] sm:text-[48px] sm:leading-[50px]"
              >
                Direct from China.{" "}
                <span class="text-ink-mute block sm:inline">Trusted like family.</span>
              </h1>

              <p
                data-hero-item=""
                class="text-ink-mute mt-5 max-w-xl text-[18px] leading-[26px] md:text-[20px]"
              >
                Twenty years connecting buyers across Europe and South America directly with audited
                Chinese manufacturers—from vehicles and heavy machinery to modular builds.
              </p>

              <form
                data-hero-item=""
                onSubmit={handleHeroSubmit}
                class="mt-8 flex max-w-lg flex-col gap-2.5 sm:flex-row sm:items-center"
              >
                <input
                  type="email"
                  value={heroEmail()}
                  onInput={(e) => setHeroEmail(e.currentTarget.value)}
                  placeholder="Enter your business email"
                  aria-label="Business email address"
                  class="border-ink/25 bg-canvas text-ink placeholder:text-ink-mute-2 focus:border-ink h-11 flex-1 rounded-[10px] border px-4 text-[15px] transition-colors focus:outline-none"
                />
                <button
                  type="submit"
                  class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-[12px] px-4 text-[14px] transition-colors duration-200"
                >
                  Start an Inquiry
                  <ArrowRight class="h-4 w-4" aria-hidden="true" />
                </button>
              </form>

              <div
                data-hero-item=""
                class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]"
              >
                <a
                  href={buildWhatsAppUrl({ sectorId: null, factoryVisit: false })}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-ink inline-flex items-center gap-1.5 transition-opacity hover:opacity-75"
                >
                  <MessageCircle class="h-3.5 w-3.5" aria-hidden="true" />
                  Chat on WhatsApp
                  <ArrowRight class="h-3 w-3" aria-hidden="true" />
                </a>
                <span class="text-hairline hidden sm:inline">|</span>
                <span class="text-ink-mute">20 years operating · Europe &amp; South America</span>
              </div>
            </div>

            {/* Single Flat Ledger Card — Zero Nested Boxes */}
            <div data-hero-item="" class="lg:col-span-5">
              <div class="border-hairline bg-canvas rounded-[12px] border p-6 md:p-7">
                <div class="flex items-center justify-between pb-4">
                  <span class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
                    EXPORT PIPELINE · ACTIVE LANES
                  </span>
                  <span class="text-ink inline-flex items-center gap-1.5 text-[12px]">
                    <span class="bg-ramp-lime h-2 w-2 rounded-full" />
                    Direct OEM
                  </span>
                </div>

                <div class="border-hairline divide-hairline divide-y border-t border-b">
                  <div class="flex items-baseline justify-between gap-4 py-3.5">
                    <div>
                      <p class="text-ink text-[14px]">EV &amp; Commercial Fleet</p>
                      <p class="text-ink-mute mt-0.5 text-[12px]">
                        Hefei / Shenzhen → Rotterdam
                      </p>
                    </div>
                    <span class="text-ink-secondary shrink-0 text-[12px]">Audit Passed</span>
                  </div>

                  <div class="flex items-baseline justify-between gap-4 py-3.5">
                    <div>
                      <p class="text-ink text-[14px]">40HQ Modular Living Units</p>
                      <p class="text-ink-mute mt-0.5 text-[12px]">
                        Foshan → Valencia / Valparaíso
                      </p>
                    </div>
                    <span class="text-ink-secondary shrink-0 text-[12px]">Loading QC</span>
                  </div>

                  <div class="flex items-baseline justify-between gap-4 py-3.5">
                    <div>
                      <p class="text-ink text-[14px]">Industrial &amp; Agro Machinery</p>
                      <p class="text-ink-mute mt-0.5 text-[12px]">Xuzhou → Santos / Hamburg</p>
                    </div>
                    <span class="text-ink-secondary shrink-0 text-[12px]">CE Verified</span>
                  </div>
                </div>

                <div class="text-ink-mute mt-4 flex items-center justify-between text-[12px]">
                  <span>6 Core Export Sectors</span>
                  <span>Since 2006</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Band 2: Clean Flat 2x3 Product-Tile Mosaic */}
        <section class="mx-auto w-full max-w-[1200px] px-5 py-16 md:px-6 md:py-24">
          <div
            data-reveal=""
            class="flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <div>
              <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
                01 · CORE EXPORT SECTORS
              </p>
              <h2 class="text-ink mt-2.5 text-[32px] leading-[36px] tracking-[-0.005em] md:text-[40px] md:leading-[42px]">
                Six industrial pillars.{" "}
                <span class="text-ink-mute">One direct China desk.</span>
              </h2>
            </div>
            <Link
              to="/products"
              class="text-ink-secondary hover:text-ink inline-flex items-center gap-1.5 text-[14px] transition-colors"
            >
              Explore all sectors
              <ArrowRight class="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div class="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            <For each={SECTORS}>
              {(sector) => (
                <button
                  type="button"
                  data-reveal=""
                  onClick={() => openInquiry(sector.id)}
                  class="group border-hairline bg-canvas hover:border-ink/25 flex flex-col justify-between rounded-[12px] border p-7 text-left transition-colors duration-200 md:pt-8 md:pr-6 md:pb-8 md:pl-8"
                >
                  <div>
                    <div class="flex items-center justify-between">
                      <span class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
                        {sector.code} · {sector.eyebrow}
                      </span>
                      <ArrowRight
                        class="text-ink-mute group-hover:text-ink h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 class="text-ink mt-3 text-[24px] leading-[28px]">{sector.label}</h3>
                    <p class="text-ink-mute mt-2 max-w-md text-[14px] leading-[20px]">
                      {sector.shortDesc}
                    </p>
                  </div>

                  {/* Flat Hairline Metadata — No Nested Boxes */}
                  <div class="border-hairline divide-hairline mt-7 divide-y border-t text-[13px]">
                    <div class="flex items-center justify-between gap-4 py-2.5">
                      <span class="text-ink-mute">Primary Lane</span>
                      <span class="text-ink text-right">{sector.previewMeta}</span>
                    </div>
                    <div class="flex items-center justify-between gap-4 pt-2.5">
                      <span class="text-ink-mute">{sector.leadSpec}</span>
                      <span class="text-ink shrink-0">Inquire →</span>
                    </div>
                  </div>
                </button>
              )}
            </For>
          </div>
        </section>

        {/* Band 3: Interactive Sourcing Workflow */}
        <section class="mx-auto w-full max-w-[1200px] px-5 py-16 md:px-6 md:py-24">
          <div data-reveal="">
            <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
              02 · EXECUTION WORKFLOW
            </p>
            <h2 class="text-ink mt-2.5 text-[32px] leading-[36px] tracking-[-0.005em] md:text-[40px] md:leading-[42px]">
              Built for certainty.{" "}
              <span class="text-ink-mute">From factory floor to port.</span>
            </h2>
          </div>

          <div data-reveal="" class="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div class="flex flex-col gap-1.5 lg:col-span-5" role="tablist" aria-label="Workflow steps">
              <For each={WORKFLOW_STEPS}>
                {(item, idx) => {
                  const isSelected = () => activeStep() === idx();
                  return (
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isSelected() ? "true" : "false"}
                      onClick={() => setActiveStep(idx())}
                      class={cn(
                        "rounded-[12px] border px-5 py-4 text-left transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isSelected()
                          ? "border-hairline bg-canvas text-ink"
                          : "hover:bg-canvas/50 text-ink-mute hover:text-ink border-transparent bg-transparent",
                      )}
                    >
                      <div class="flex items-center justify-between">
                        <span class="text-[10px] tracking-[0.18px] uppercase">
                          STEP {item.step}
                        </span>
                        <span class="text-ink-mute text-[12px]">{item.badge}</span>
                      </div>
                      <p class="text-ink mt-1 text-[18px] leading-[24px]">{item.title}</p>
                      <p class="text-ink-mute mt-1 text-[13px] leading-[19px]">{item.summary}</p>
                    </button>
                  );
                }}
              </For>
            </div>

            <div class="lg:col-span-7">
              <div class="border-hairline bg-canvas flex h-full flex-col justify-between rounded-[12px] border p-6 md:p-8">
                <div>
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
                      DELIVERABLE SPEC · STEP {currentStep().step}
                    </span>
                    <span class="text-ink-mute text-[12px]">
                      Turnaround: {currentStep().turnaround}
                    </span>
                  </div>

                  <h3 class="text-ink mt-5 text-[28px] leading-[32px]">{currentStep().title}</h3>
                  <p class="text-ink-mute mt-2 text-[16px] leading-[24px]">
                    {currentStep().summary}
                  </p>

                  <div class="border-hairline divide-hairline mt-6 divide-y border-t border-b">
                    <For each={currentStep().checklist}>
                      {(point) => (
                        <div class="flex items-center gap-3 py-3.5 text-[14px]">
                          <Check class="text-ink h-4 w-4 shrink-0" aria-hidden="true" />
                          <span class="text-ink-secondary">{point}</span>
                        </div>
                      )}
                    </For>
                  </div>
                </div>

                <div class="mt-7 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to="/services"
                    class="text-ink-secondary hover:text-ink text-[14px] transition-colors"
                  >
                    Read full service standards →
                  </Link>
                  <button
                    type="button"
                    onClick={() => openInquiry()}
                    class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover inline-flex items-center gap-1.5 rounded-[12px] px-3.5 py-2 text-[14px] transition-colors"
                  >
                    Schedule a Call
                    <ArrowRight class="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Band 4: Editorial Highlight & Heritage Metrics */}
        <section class="mx-auto w-full max-w-[1200px] px-5 pt-4 pb-20 md:px-6 md:pb-28">
          <div
            data-reveal=""
            class="border-hairline bg-canvas rounded-[12px] border p-7 md:p-12"
          >
            <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
              03 · PARTNERSHIP PHILOSOPHY
            </p>
            <blockquote class="text-ink mt-4 max-w-4xl text-[26px] leading-[34px] tracking-[-0.005em] md:text-[36px] md:leading-[44px]">
              &ldquo;For{" "}
              <span class="bg-ramp-lime text-on-ramp-lime rounded-[4px] px-1.5">20 years</span>, we
              have stood beside buyers across{" "}
              <span class="bg-ramp-lime text-on-ramp-lime rounded-[4px] px-1.5">
                Europe &amp; South America
              </span>
              —auditing factories in person and shipping every order with family accountability.&rdquo;
            </blockquote>

            <div class="border-hairline mt-10 grid grid-cols-1 gap-6 border-t pt-8 sm:grid-cols-3">
              <div>
                <p class="text-ink text-[40px] leading-[42px] tracking-[-0.01em]">2006</p>
                <p class="text-ink-mute mt-1.5 text-[13px]">
                  Year established in China, serving continuous repeat export buyers
                </p>
              </div>
              <div>
                <p class="text-ink text-[40px] leading-[42px] tracking-[-0.01em]">6</p>
                <p class="text-ink-mute mt-1.5 text-[13px]">
                  Core industrial &amp; modular export verticals with vetted OEMs
                </p>
              </div>
              <div>
                <p class="text-ink text-[40px] leading-[42px] tracking-[-0.01em]">100%</p>
                <p class="text-ink-mute mt-1.5 text-[13px]">
                  On-site factory accompaniment available across major China hubs
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
