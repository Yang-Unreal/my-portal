import { createFileRoute, Link } from "@tanstack/solid-router";
import { createSignal, For, onSettled } from "solid-js";
import { ArrowRight, Check } from "@/components/icons";
import { useInquiry } from "@/components/inquiry-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SECTORS, type SectorId } from "@/config/site";
import { observeSectionReveal, playHeroReveal } from "@/lib/motion";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

// Focused on core market: South America
const HERO_SCENES = [
  {
    code: "40HQ · MODULAR",
    originCode: "CN",
    originLabel: "China Direct",
    destCode: "SA",
    destLabel: "South America",
    term: "FOB / CIF",
    statusLine: "Factory audit passed · Modular housing ready for South America.",
  },
  {
    code: "RO-RO · EV FLEET",
    originCode: "CN",
    originLabel: "China Direct",
    destCode: "SA",
    destLabel: "South America",
    term: "CIF Direct",
    statusLine: "Direct OEM vehicle allocation confirmed for South America.",
  },
  {
    code: "40FR · MACHINERY",
    originCode: "CN",
    originLabel: "China Direct",
    destCode: "SA",
    destLabel: "South America",
    term: "EXW / FOB",
    statusLine: "Pre-shipment load test approved for South America delivery.",
  },
] as const;

type HeroScene = (typeof HERO_SCENES)[number];

const TICKER_ITEMS = [
  { label: "CORE MARKET", value: "SOUTH AMERICA" },
  { label: "YEARS OPERATING", value: "20+" },
  { label: "CORE SECTORS", value: "06" },
  { label: "GLOBAL REACH", value: "SA · EU · AF · SEA" },
  { label: "FACTORY AUDITS", value: "ON-SITE" },
  { label: "OEM PRICING", value: "DIRECT" },
  { label: "ESTABLISHED", value: "2006" },
] as const;

const REGION_LANES = [
  {
    eyebrow: "SOUTH AMERICA · CORE",
    title: "South America lanes.",
    muted: "CKD, SKD & CBU.",
    to: "/about",
  },
  {
    eyebrow: "EUROPE",
    title: "Europe direct export.",
    muted: "Compliance & CE ready.",
    to: "/about",
  },
  {
    eyebrow: "AFRICA",
    title: "Africa supply programs.",
    muted: "Machinery & modular.",
    to: "/about",
  },
  {
    eyebrow: "SOUTHEAST ASIA",
    title: "Southeast Asia delivery.",
    muted: "Furniture & OEM lines.",
    to: "/about",
  },
] as const;

const BENTO_SUBTITLES: Record<SectorId, string> = {
  automobiles: "that clear customs smoothly",
  machinery: "built for heavy-duty uptime",
  motorcycles: "with spare-part continuity",
  "modular-houses": "engineered for rapid assembly",
  furniture: "from China's craft hubs",
  "custom-sourcing": "matched to your exact spec",
};

function DotGridGlyph() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="currentColor"
      aria-hidden="true"
      class="text-ink shrink-0"
    >
      <circle cx="2" cy="2" r="1.1" />
      <circle cx="6" cy="2" r="1.1" opacity="0.4" />
      <circle cx="10" cy="2" r="1.1" />
      <circle cx="2" cy="6" r="1.1" opacity="0.4" />
      <circle cx="6" cy="6" r="1.1" />
      <circle cx="10" cy="6" r="1.1" opacity="0.4" />
      <circle cx="2" cy="10" r="1.1" />
      <circle cx="6" cy="10" r="1.1" opacity="0.4" />
      <circle cx="10" cy="10" r="1.1" />
    </svg>
  );
}

/** Single centered matte dark export corridor card — focused on South America */
function ExportManifestCard(props: { scene: HeroScene }) {
  return (
    <div class="relative flex h-[158px] w-full flex-col justify-between overflow-hidden rounded-[12px] bg-[#1d1c1a] px-6 py-4.5 text-white shadow-[0_20px_44px_-18px_rgba(12,10,8,0.42)]">
      <div class="flex items-center justify-between gap-2">
        <span class="truncate text-[10px] tracking-[0.16em] text-white/60 uppercase">
          {props.scene.code}
        </span>
        <span class="inline-flex shrink-0 items-center gap-1.5 text-[10px] tracking-[0.12em] text-white/75 uppercase">
          <span class="bg-ramp-lime h-1.5 w-1.5 rounded-full" />
          Core Lane
        </span>
      </div>

      <div class="my-auto py-1">
        <div class="flex items-center justify-between gap-4">
          <span class="font-mono text-[26px] leading-none tracking-tight text-white">
            {props.scene.originCode}
          </span>
          <svg viewBox="0 0 180 18" fill="none" aria-hidden="true" class="h-4 min-w-[60px] flex-1">
            <path
              d="M2 9 H178"
              stroke="rgba(255,255,255,0.45)"
              stroke-width="1.2"
              stroke-dasharray="4 4"
              class="animate-route-dash"
            />
            <circle cx="4" cy="9" r="2.5" fill="#ffffff" />
            <circle cx="176" cy="9" r="3" fill="#e4f222" />
          </svg>
          <span class="font-mono text-[26px] leading-none tracking-tight text-white">
            {props.scene.destCode}
          </span>
        </div>
        <div class="mt-1.5 flex items-center justify-between gap-2 text-[12px] text-white/60">
          <span>{props.scene.originLabel}</span>
          <span>{props.scene.destLabel}</span>
        </div>
      </div>

      <div class="flex items-center justify-between gap-2 border-t border-white/12 pt-2.5 text-[11px]">
        <span class="truncate text-white/55">Terms: {props.scene.term}</span>
        <span class="shrink-0 text-white/85">Direct OEM</span>
      </div>
    </div>
  );
}

function HomeComponent() {
  const { openInquiry } = useInquiry();
  const [heroEmail, setHeroEmail] = createSignal("");
  const [tailorInput, setTailorInput] = createSignal("");
  const [tailorSector, setTailorSector] = createSignal<SectorId | null>(null);
  const [sceneIndex, setSceneIndex] = createSignal(0);

  let heroRef: HTMLElement | undefined;
  let pageRef: HTMLDivElement | undefined;

  onSettled(() => {
    const cleanHero = playHeroReveal(heroRef);
    const cleanSections = observeSectionReveal(pageRef);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const timer = prefersReduced
      ? undefined
      : setInterval(() => {
          setSceneIndex((i) => (i + 1) % HERO_SCENES.length);
        }, 3800);

    return () => {
      cleanHero?.();
      cleanSections?.();
      if (timer) clearInterval(timer);
    };
  });

  const handleHeroSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    openInquiry({ email: heroEmail().trim() });
  };

  const handleTailorSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    const val = tailorInput().trim();
    const looksLikeEmail = val.includes("@");
    openInquiry({
      sector: tailorSector(),
      email: looksLikeEmail ? val : "",
    });
  };

  const currentScene = () => HERO_SCENES[sceneIndex()] ?? HERO_SCENES[0];
  const bentoTop = SECTORS.filter((s) => s.id === "automobiles" || s.id === "machinery");
  const bentoRow2 = SECTORS.filter(
    (s) => s.id === "motorcycles" || s.id === "modular-houses" || s.id === "furniture",
  );

  return (
    <div ref={pageRef} class="bg-paper text-ink flex min-h-dvh flex-col overflow-x-clip">
      <SiteHeader />

      <main class="flex-1">
        {/* S0 · Tall Ramp Editorial Hero + South America Focus Stage + Sticky-to-Docked Ticker */}
        <section ref={heroRef} class="bg-paper relative w-full pt-14 md:pt-20">
          <div class="mx-auto w-full max-w-[1100px] px-5 text-center md:px-10">
            <p
              data-hero-item=""
              class="text-ink-mute inline-flex flex-wrap items-center justify-center gap-2 text-[10px] leading-[22px] tracking-[0.18px] uppercase"
            >
              <span>CHINA DIRECT SOURCING &amp; EXPORT:</span>
              <span class="bg-stone text-ink rounded-[4px] px-2 py-0.5 tabular-nums">
                SINCE 2006
              </span>
            </p>

            <h1
              data-hero-item=""
              class="text-ink mt-3.5 text-[38px] leading-[1.06] tracking-[-0.01em] sm:text-[52px] md:text-[64px] md:leading-[68px]"
            >
              Direct from China. Built on trust.
            </h1>

            <form
              data-hero-item=""
              onSubmit={handleHeroSubmit}
              class="border-hairline mx-auto mt-7 flex h-[60px] max-w-[450px] items-center rounded-[12px] border bg-[#212121]/[0.024] p-1"
            >
              <input
                type="email"
                value={heroEmail()}
                onInput={(e) => setHeroEmail(e.currentTarget.value)}
                placeholder="What's your work email?"
                aria-label="Work email address"
                class="text-ink placeholder:text-ink-mute h-[50px] min-w-0 flex-1 rounded-[10px] bg-transparent px-4 text-[16px] leading-[22px] transition-colors duration-150 focus:outline-none"
              />
              <button
                type="submit"
                class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover h-[50px] shrink-0 rounded-[8px] px-5 text-[15px] transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
              >
                Start an inquiry
              </button>
            </form>

            <p data-hero-item="" class="text-ink-mute mt-3.5 text-[13px]">
              Built for South America. Also serving Europe, Africa &amp; Southeast Asia.
            </p>
          </div>

          {/* Full-Bleed Stepped Showcase Stage */}
          <div
            data-hero-item=""
            class="mt-12 flex w-full items-end justify-center gap-0 md:mt-14"
          >
            {/* Outer left textured wing */}
            <div
              aria-hidden="true"
              class="bg-ramp-side-mesh hidden h-[170px] flex-1 md:h-[210px] lg:block"
            />

            {/* Inner left region panel */}
            <div
              aria-hidden="true"
              class="bg-stone relative hidden h-[270px] w-[180px] shrink-0 flex-col justify-start gap-3 overflow-hidden p-5 sm:flex md:h-[330px] md:w-[220px] xl:w-[250px]"
            >
              <p class="text-ink-mute text-[10px] tracking-[0.16px] uppercase">EXPORT REGIONS</p>
              <svg viewBox="0 0 220 112" fill="none" class="h-[88px] w-full opacity-60">
                <path
                  d="M14 90 Q 108 16 206 38"
                  stroke="#0c0a08"
                  stroke-width="1.2"
                  stroke-dasharray="4 4"
                  class="animate-route-dash"
                />
                <circle cx="14" cy="90" r="3.5" fill="#0c0a08" />
                <circle cx="206" cy="38" r="4" fill="#e4f222" stroke="#0c0a08" stroke-width="1" />
                <text x="14" y="108" fill="#6d6c6b" font-size="9">
                  China Direct
                </text>
                <text x="132" y="24" fill="#6d6c6b" font-size="9">
                  SA · EU · AF · SEA
                </text>
              </svg>
              <p class="text-ink-mute text-[11px]">Core focus: South America</p>
            </div>

            {/* Center Focal Showcase Panel: Manifest Card + Status Pill */}
            <div class="bg-ramp-stage-mesh relative flex h-[380px] w-full max-w-[700px] shrink-0 flex-col items-center justify-start overflow-hidden px-6 pt-7 md:h-[460px] md:px-10 md:pt-8">
              <p class="text-ink-mute mb-3.5 text-[10px] tracking-[0.18px] uppercase">
                SOURCING STAYS UNDER YOUR CONTROL
              </p>

              <div class="flex w-full max-w-[520px] flex-col gap-2.5">
                <ExportManifestCard scene={currentScene()} />

                <div class="animate-bubble-in flex items-center gap-2.5 rounded-[10px] bg-white px-4 py-2.5 text-left shadow-[0_12px_28px_-10px_rgba(12,10,8,0.12)]">
                  <span class="bg-ramp-lime text-on-ramp-lime flex h-5 w-5 shrink-0 items-center justify-center rounded-full">
                    <Check class="h-3 w-3" aria-hidden="true" />
                  </span>
                  <p class="text-ink min-w-0 text-[13px] leading-[18px]">
                    {currentScene().statusLine}
                  </p>
                </div>
              </div>
            </div>

            {/* Inner right SLA panel */}
            <div
              aria-hidden="true"
              class="bg-stone hidden h-[270px] w-[180px] shrink-0 flex-col justify-start gap-4 p-5 sm:flex md:h-[330px] md:w-[220px] xl:w-[250px]"
            >
              <p class="text-ink-mute text-[10px] tracking-[0.16px] uppercase">RESPONSE SLA</p>
              <div class="space-y-2.5">
                <div class="flex items-center justify-between text-[12px]">
                  <span class="text-ink-mute">Quotes</span>
                  <span class="text-ink tabular-nums">48h</span>
                </div>
                <div class="h-1 w-full rounded-full bg-black/8">
                  <div class="bg-ink h-1 w-4/5 rounded-full" />
                </div>
                <div class="flex items-center justify-between pt-2 text-[12px]">
                  <span class="text-ink-mute">Audit Report</span>
                  <span class="text-ink tabular-nums">3–5d</span>
                </div>
                <div class="h-1 w-full rounded-full bg-black/8">
                  <div class="bg-ink/60 h-1 w-3/5 rounded-full" />
                </div>
              </div>
              <p class="text-ink-mute text-[11px]">Zero hidden markup</p>
            </div>

            {/* Outer right textured wing */}
            <div
              aria-hidden="true"
              class="bg-ramp-side-mesh hidden h-[170px] flex-1 md:h-[210px] lg:block"
            />
          </div>

          {/* Sticky-to-Docked Ticker Bar with per-item vertical dividers */}
          <div class="border-hairline bg-paper/95 sticky bottom-0 z-30 w-full border-t border-b backdrop-blur-md">
            <div class="mx-auto flex h-[40px] max-w-[1440px] items-center px-5 md:px-10 xl:px-16">
              <div class="flex shrink-0 items-center gap-2 pr-4">
                <DotGridGlyph />
                <span class="text-ink text-[10px] tracking-[0.16px] whitespace-nowrap uppercase">
                  EXPORT DESK TODAY:
                </span>
              </div>

              <span aria-hidden="true" class="bg-hairline h-4 w-px shrink-0" />

              <div class="ramp-ticker-mask relative flex-1 overflow-hidden">
                <div class="animate-ramp-marquee flex w-max items-center whitespace-nowrap">
                  <For each={[...TICKER_ITEMS, ...TICKER_ITEMS]}>
                    {(item) => (
                      <div class="border-hairline flex items-center gap-2 border-r px-5 text-[10px] tracking-[0.16px] uppercase">
                        <span class="text-ink-mute">{item.label}:</span>
                        <span class="bg-stone text-ink rounded-[4px] px-2 py-0.5 tabular-nums">
                          {item.value}
                        </span>
                      </div>
                    )}
                  </For>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* S1 · Importers & 4 Global Regions (South America leads) */}
        <section class="mx-auto mt-20 w-full max-w-[1440px] px-5 md:mt-28 md:px-10 xl:px-16">
          <div data-reveal="" class="max-w-[780px]">
            <h2 class="text-ink text-[36px] leading-[40px] tracking-[-0.01em] md:text-[48px] md:leading-[50px]">
              Importers on Liming source direct from China&apos;s top factories.
            </h2>
            <p class="text-ink-mute mt-4 max-w-[560px] text-[18px] leading-[24px]">
              Serving core buyers across South America alongside Europe, Africa, and Southeast
              Asia—vehicles, machinery, and modular procurement on one transparent desk.
            </p>
            <div class="mt-7 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => openInquiry()}
                class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover h-[43px] rounded-[6px] px-4 text-[15px] transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
              >
                Start an inquiry
              </button>
              <Link
                to="/products"
                class="bg-stone text-ink hover:bg-stone-hover inline-flex h-[43px] items-center rounded-[6px] px-4 text-[15px] transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
              >
                Explore sectors
              </Link>
            </div>
          </div>

          <div class="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <For each={REGION_LANES}>
              {(region) => (
                <Link
                  to={region.to}
                  data-reveal=""
                  class="group border-hairline bg-stone flex h-[220px] flex-col justify-between rounded-[12px] border p-7 transition-colors duration-300 hover:border-ink/20"
                >
                  <div class="flex items-center justify-between">
                    <span class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
                      {region.eyebrow}
                    </span>
                    <span class="border-hairline bg-paper flex h-8 w-8 items-center justify-center rounded-full border">
                      <ArrowRight
                        class="text-ink ramp-arrow-hover h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <h3 class="text-ink text-[22px] leading-[26px]">
                    {region.title} <span class="text-ink-mute block">{region.muted}</span>
                  </h3>
                </Link>
              )}
            </For>
          </div>
        </section>

        {/* S2 · Ramp 2+3 Bento Grid */}
        <section class="mx-auto mt-24 w-full max-w-[1440px] px-5 md:mt-32 md:px-10 xl:px-16">
          <div data-reveal="" class="max-w-[755px]">
            <h2 class="text-ink text-[34px] leading-[38px] tracking-[-0.005em] md:text-[40px] md:leading-[42px]">
              One partner for all of China sourcing.{" "}
              <span class="text-ink-mute">Six industrial verticals, working end to end.</span>
            </h2>
            <div class="mt-7 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => openInquiry()}
                class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover h-[43px] rounded-[6px] px-4 text-[15px] transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
              >
                Get started
              </button>
              <Link
                to="/products"
                class="bg-stone text-ink hover:bg-stone-hover inline-flex h-[43px] items-center rounded-[6px] px-4 text-[15px] transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
              >
                View all sectors
              </Link>
            </div>
          </div>

          {/* Row 1: 2 Large Bento Cards with ambient diagonal mesh */}
          <div class="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <For each={bentoTop}>
              {(sector) => (
                <button
                  type="button"
                  data-reveal=""
                  onClick={() => openInquiry(sector.id)}
                  class="group border-hairline bg-ramp-stage-mesh relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[12px] border p-8 text-left transition-colors duration-300 hover:border-ink/20"
                >
                  <div class="flex items-start justify-between gap-4">
                    <div>
                      <h3 class="text-ink max-w-[360px] text-[24px] leading-[28px]">
                        {sector.label}{" "}
                        <span class="text-ink-mute">{BENTO_SUBTITLES[sector.id]}</span>
                      </h3>
                      <p class="text-ink-mute mt-3 max-w-md text-[15px] leading-[22px]">
                        {sector.shortDesc}
                      </p>
                    </div>
                    <span class="border-hairline bg-paper flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border">
                      <ArrowRight class="text-ink ramp-arrow-hover h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div class="mt-10 flex items-center justify-between rounded-[12px] bg-white px-5 py-4 shadow-[0_10px_28px_-12px_rgba(12,10,8,0.12)]">
                    <div>
                      <p class="text-ink text-[14px]">{sector.previewTitle}</p>
                      <p class="text-ink-mute mt-0.5 text-[12px]">{sector.previewMeta}</p>
                    </div>
                    <span class="text-ink text-[13px]">{sector.previewStatus}</span>
                  </div>
                </button>
              )}
            </For>
          </div>

          {/* Row 2: 3 Medium Warm Stone Bento Cards */}
          <div class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            <For each={bentoRow2}>
              {(sector) => (
                <button
                  type="button"
                  data-reveal=""
                  onClick={() => openInquiry(sector.id)}
                  class="group border-hairline bg-stone relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[12px] border p-7 text-left transition-colors duration-300 hover:border-ink/20 md:p-8"
                >
                  <div class="flex items-start justify-between gap-3">
                    <div>
                      <h3 class="text-ink text-[22px] leading-[26px] md:text-[24px] md:leading-[28px]">
                        {sector.label}{" "}
                        <span class="text-ink-mute">{BENTO_SUBTITLES[sector.id]}</span>
                      </h3>
                      <p class="text-ink-mute mt-3 text-[14px] leading-[20px]">
                        {sector.shortDesc}
                      </p>
                    </div>
                    <span class="border-hairline bg-paper flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border">
                      <ArrowRight class="text-ink ramp-arrow-hover h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div class="mt-8 flex items-center justify-between gap-2 rounded-[10px] bg-white px-4 py-3.5 shadow-[0_8px_24px_-12px_rgba(12,10,8,0.1)]">
                    <span class="text-ink truncate text-[13px]">{sector.previewMeta}</span>
                    <span class="text-ink-mute shrink-0 text-[12px]">{sector.previewStatus}</span>
                  </div>
                </button>
              )}
            </For>
          </div>
        </section>

        {/* S3 · Interactive Custom Sourcing Form */}
        <section class="mx-auto mt-24 w-full max-w-[1440px] px-5 md:mt-32 md:px-10 xl:px-16">
          <div
            data-reveal=""
            class="border-hairline bg-ramp-stage-mesh rounded-[12px] border px-6 py-16 md:py-20"
          >
            <div class="mx-auto max-w-[800px] text-center">
              <h2 class="text-ink text-[36px] leading-[40px] tracking-[-0.01em] md:text-[48px] md:leading-[50px]">
                See factory options for your business.
              </h2>
            </div>

            <form onSubmit={handleTailorSubmit} class="mx-auto mt-9 max-w-[644px]">
              <input
                type="text"
                value={tailorInput()}
                onInput={(e) => setTailorInput(e.currentTarget.value)}
                placeholder="Work email or target product spec"
                aria-label="Work email or product specification"
                class="border-border-warm bg-paper text-ink placeholder:text-ink-mute focus:border-ink h-[58px] w-full rounded-[6px] border px-5 text-[16px] transition-colors focus:outline-none"
              />

              <p class="text-ink mt-5 mb-2.5 text-[14px]">What are you looking to source?</p>

              <div class="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                <For each={SECTORS}>
                  {(sector) => {
                    const selected = () => tailorSector() === sector.id;
                    return (
                      <button
                        type="button"
                        onClick={() =>
                          setTailorSector((prev) => (prev === sector.id ? null : sector.id))
                        }
                        class={cn(
                          "h-[52px] rounded-[6px] px-3 text-[15px] leading-[22px] transition-colors duration-150 ease-[cubic-bezier(0.4,0,0.2,1)]",
                          selected()
                            ? "bg-ink-charcoal text-white"
                            : "bg-white text-ink hover:bg-stone",
                        )}
                      >
                        {sector.label}
                      </button>
                    );
                  }}
                </For>
              </div>

              <button
                type="submit"
                class="bg-ink-charcoal mt-4 h-[51px] w-full rounded-[6px] text-[16px] text-white transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-[#212121]/80"
              >
                Get tailored factory quotes
              </button>

              <p class="text-ink-mute mt-3 text-center text-[12px]">
                Direct manufacturer quotes within 48 hours · Zero trading-company markups
              </p>
            </form>
          </div>
        </section>

        {/* S4 · Alternating Workflow Story Rows */}
        <section class="mx-auto mt-24 w-full max-w-[1440px] px-5 md:mt-32 md:px-10 xl:px-16">
          <div data-reveal="" class="mx-auto max-w-[1000px] text-center">
            <h2 class="text-ink text-[36px] leading-[40px] tracking-[-0.01em] md:text-[48px] md:leading-[50px]">
              Built on twenty years of factory audits.{" "}
              <span class="text-ink-mute">One clear process from floor to delivery.</span>
            </h2>
            <div class="mt-7">
              <Link
                to="/services"
                class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover inline-flex h-[43px] items-center rounded-[6px] px-4 text-[15px] transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
              >
                Explore our services
              </Link>
            </div>
          </div>

          <div class="mt-16 space-y-20">
            <div
              data-reveal=""
              class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div class="lg:col-span-5">
                <h3 class="text-ink text-[26px] leading-[30px] md:text-[28px] md:leading-[32px]">
                  Supplier Audits &amp; Benchmarking.{" "}
                  <span class="text-ink-mute">
                    Verified on the factory floor before deposits move.
                  </span>
                </h3>
                <p class="text-ink-mute mt-4 text-[16px] leading-[24px]">
                  Every manufacturer is benchmarked side by side across EXW, FOB, and CIF terms,
                  with export licenses, capacity, and regional certifications checked in person.
                </p>
                <Link
                  to="/services"
                  class="group text-ink-mute hover:text-ink mt-5 inline-flex items-center gap-1.5 text-[15px] transition-colors duration-300"
                >
                  Read audit standards
                  <ArrowRight class="ramp-arrow-hover h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div class="lg:col-span-7">
                <div class="border-hairline bg-stone flex min-h-[340px] items-center justify-center rounded-[12px] border p-8 md:min-h-[420px]">
                  <div class="w-full max-w-[440px] rounded-[12px] bg-white p-6 shadow-[0_14px_34px_-14px_rgba(12,10,8,0.1)]">
                    <div class="flex items-center justify-between">
                      <span class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
                        AUDIT CHECKLIST · VERIFIED
                      </span>
                      <span class="bg-ramp-lime text-on-ramp-lime rounded-[6px] px-2 py-0.5 text-[11px]">
                        Passed
                      </span>
                    </div>
                    <div class="border-hairline divide-hairline mt-4 divide-y border-t text-[14px]">
                      <div class="flex items-center justify-between py-3">
                        <span class="text-ink">Export License &amp; Tax Standing</span>
                        <Check class="text-ink h-4 w-4" aria-hidden="true" />
                      </div>
                      <div class="flex items-center justify-between py-3">
                        <span class="text-ink">Production Line &amp; Tooling Capacity</span>
                        <Check class="text-ink h-4 w-4" aria-hidden="true" />
                      </div>
                      <div class="flex items-center justify-between pt-3">
                        <span class="text-ink">Regional Compliance Documentation</span>
                        <Check class="text-ink h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              data-reveal=""
              class="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div class="order-2 lg:order-1 lg:col-span-7">
                <div class="border-hairline bg-stone flex min-h-[340px] items-center justify-center rounded-[12px] border p-8 md:min-h-[420px]">
                  <div class="w-full max-w-[440px] rounded-[12px] bg-white p-6 shadow-[0_14px_34px_-14px_rgba(12,10,8,0.1)]">
                    <div class="flex items-center justify-between">
                      <span class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
                        ON-SITE VISIT &amp; DISPATCH QC
                      </span>
                      <span class="bg-stone text-ink rounded-[6px] px-2 py-0.5 text-[11px]">
                        China Desk
                      </span>
                    </div>
                    <div class="border-hairline divide-hairline mt-4 divide-y border-t text-[14px]">
                      <div class="flex items-center justify-between py-3">
                        <span class="text-ink">Bilingual Factory Accompaniment</span>
                        <span class="text-ink-mute text-[13px]">Included</span>
                      </div>
                      <div class="flex items-center justify-between py-3">
                        <span class="text-ink">Pre-Shipment Batch Inspection</span>
                        <span class="text-ink-mute text-[13px]">Photo &amp; Video</span>
                      </div>
                      <div class="flex items-center justify-between pt-3">
                        <span class="text-ink">Global Freight Coordination</span>
                        <span class="text-ink-mute text-[13px]">Direct</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="order-1 lg:order-2 lg:col-span-5">
                <h3 class="text-ink text-[26px] leading-[30px] md:text-[28px] md:leading-[32px]">
                  Accompanied Visits &amp; Export QC.{" "}
                  <span class="text-ink-mute">
                    Personal execution across China&apos;s manufacturing hubs.
                  </span>
                </h3>
                <p class="text-ink-mute mt-4 text-[16px] leading-[24px]">
                  Planning to inspect factories in person? Our team arranges your route, negotiates
                  at the factory table, and oversees pre-shipment container loading.
                </p>
                <button
                  type="button"
                  onClick={() => openInquiry()}
                  class="group text-ink-mute hover:text-ink mt-5 inline-flex items-center gap-1.5 text-[15px] transition-colors duration-300"
                >
                  Schedule a visit
                  <ArrowRight class="ramp-arrow-hover h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* S5 · Compact Horizontal CTA Strip */}
        <section class="mx-auto mt-24 w-full max-w-[1440px] px-5 md:mt-32 md:px-10 xl:px-16">
          <div
            data-reveal=""
            class="border-hairline flex flex-col justify-between gap-6 border-t pt-12 md:flex-row md:items-center"
          >
            <div class="max-w-[680px]">
              <p class="text-ink text-[22px] leading-[28px]">
                Ready to source directly from China?
              </p>
              <p class="text-ink-mute mt-1 text-[18px] leading-[24px]">
                Connect with our team via email or WhatsApp for verified factory quotes.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openInquiry()}
              class="bg-ink-charcoal h-[51px] shrink-0 rounded-[6px] px-5 text-[16px] text-white transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-[#212121]/80"
            >
              Start an inquiry
            </button>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
