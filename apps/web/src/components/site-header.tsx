import { Link, useRouterState } from "@tanstack/solid-router";
import { createEffect, createSignal, For, Show } from "solid-js";
import { BrandLogo } from "@/components/brand-logo";
import { IconMenu } from "@/components/icon-menu";
import { ArrowRight, X } from "@/components/icons";
import { useInquiry } from "@/components/inquiry-provider";
import { buildWhatsAppUrl, SECTORS, type SectorId } from "@/config/site";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { to: "/services", label: "Services", index: "02" },
  { to: "/about", label: "About", index: "03" },
  { to: "/contact", label: "Contact", index: "04" },
] as const;

function ChevronDown(props: { class?: string }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      stroke-width="1.4"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      class={props.class}
    >
      <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
    </svg>
  );
}

function SectorMiniIcon(props: { id: SectorId }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      class="text-ink h-4 w-4"
    >
      <Show when={props.id === "automobiles"}>
        <path d="M5 17H3v-5l2-5h14l2 5v5h-2" />
        <circle cx="7.5" cy="17" r="2" />
        <circle cx="16.5" cy="17" r="2" />
        <path d="M9.5 17h5" />
      </Show>
      <Show when={props.id === "motorcycles"}>
        <circle cx="5.5" cy="16.5" r="3" />
        <circle cx="18.5" cy="16.5" r="3" />
        <path d="M9 16.5h4l2.5-6h-5L8 14" />
        <path d="M15.5 10.5 14 7h2.5" />
      </Show>
      <Show when={props.id === "machinery"}>
        <rect x="3" y="13" width="10" height="6" rx="1" />
        <path d="M13 15h4l4 4" />
        <path d="M8 13V9l5-4 4 3" />
      </Show>
      <Show when={props.id === "modular-houses"}>
        <path d="M3 10 12 4l9 6" />
        <path d="M5 9v11h14V9" />
        <path d="M10 20v-6h4v6" />
      </Show>
      <Show when={props.id === "furniture"}>
        <path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" />
        <path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3v-5Z" />
        <path d="M6 18v2M18 18v2" />
      </Show>
      <Show when={props.id === "custom-sourcing"}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </Show>
    </svg>
  );
}

function isInsideRect(x: number, y: number, rect: DOMRect, pad = 0): boolean {
  return (
    x >= rect.left - pad &&
    x <= rect.right + pad &&
    y >= rect.top - pad &&
    y <= rect.bottom + pad
  );
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = createSignal(false);
  const [showBanner, setShowBanner] = createSignal(true);
  const [overDarkFooter, setOverDarkFooter] = createSignal(false);
  const [megaOpen, setMegaOpen] = createSignal(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { openInquiry } = useInquiry();

  let triggerRef: HTMLDivElement | undefined;
  let panelRef: HTMLDivElement | undefined;

  // Immediate 0ms hit-test close outside Products button, bridge, and visible white card
  createEffect(
    () => megaOpen(),
    (isOpen) => {
      if (!isOpen || typeof window === "undefined") return;

      const handlePointerMove = (e: PointerEvent) => {
        const trigger = triggerRef;
        const panel = panelRef;
        if (!trigger || !panel) return;

        const tRect = trigger.getBoundingClientRect();
        const pRect = panel.getBoundingClientRect();
        const x = e.clientX;
        const y = e.clientY;

        const inTrigger = isInsideRect(x, y, tRect, 2);
        const inPanel = isInsideRect(x, y, pRect, 0);
        const inBridge =
          x >= tRect.left - 12 &&
          x <= tRect.right + 12 &&
          y >= tRect.bottom - 2 &&
          y <= pRect.top + 4;

        if (!inTrigger && !inPanel && !inBridge) {
          setMegaOpen(false);
        }
      };

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMegaOpen(false);
      };

      const handleBlur = () => setMegaOpen(false);

      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("keydown", handleKeyDown);
      window.addEventListener("blur", handleBlur);

      return () => {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("keydown", handleKeyDown);
        window.removeEventListener("blur", handleBlur);
      };
    },
  );

  createEffect(
    () => pathname(),
    () => {
      setMegaOpen(false);
      if (typeof window === "undefined") return;
      const checkFooterOverlap = () => {
        const footer = document.querySelector("footer");
        if (!footer) {
          setOverDarkFooter(false);
          return;
        }
        const rect = footer.getBoundingClientRect();
        setOverDarkFooter(rect.top <= 72 && rect.bottom > 0);
      };
      checkFooterOverlap();
      window.addEventListener("scroll", checkFooterOverlap, { passive: true });
      return () => window.removeEventListener("scroll", checkFooterOverlap);
    },
  );

  const exportGroup = SECTORS.slice(0, 3);
  const buildGroup = SECTORS.slice(3, 6);
  const whatsappHref = buildWhatsAppUrl({ sectorId: null, factoryVisit: false });

  return (
    <header class="sticky top-0 z-40 w-full">
      {/* Top Announcement Bar */}
      <Show when={showBanner()}>
        <div class="bg-ink relative flex h-9 items-center justify-center px-10 text-[13px] text-white">
          <p class="truncate text-center">
            20 years exporting direct from China to South America, Europe, Africa &amp; Southeast
            Asia.{" "}
            <Link to="/services" class="underline underline-offset-4 hover:text-white/80">
              See our standards →
            </Link>
          </p>
          <button
            type="button"
            onClick={() => setShowBanner(false)}
            aria-label="Dismiss announcement"
            class="absolute right-4 flex h-6 w-6 items-center justify-center text-white/60 transition-colors hover:text-white"
          >
            <X class="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </Show>

      {/* Main Sticky Glass Navbar */}
      <div
        class={cn(
          "relative transition-colors duration-150 backdrop-blur-[25px]",
          overDarkFooter() ? "bg-[#212121]/35 text-white" : "bg-white/75 text-ink",
        )}
      >
        <div class="mx-auto flex h-[66px] w-full max-w-[1440px] items-center justify-between px-5 md:px-10 xl:px-16">
          <div class="flex items-center gap-10">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              class="flex items-center transition-opacity duration-200 hover:opacity-75"
              aria-label="Liming Home"
            >
            <BrandLogo class="block h-[14px] w-auto" />
            </Link>

            <nav aria-label="Main navigation" class="hidden items-center gap-1 md:flex">
              <div
                ref={(el) => {
                  triggerRef = el;
                }}
                onMouseEnter={() => setMegaOpen(true)}
                class="relative"
              >
                <button
                  type="button"
                  aria-expanded={megaOpen() ? "true" : "false"}
                  onClick={() => setMegaOpen((prev) => !prev)}
                  class={cn(
                    "inline-flex items-center gap-1.5 px-3.5 py-2 text-[14px] leading-[14px] transition-colors duration-200",
                    overDarkFooter()
                      ? "text-white hover:text-white/80"
                      : pathname() === "/products" || megaOpen()
                        ? "text-ink"
                        : "text-ink hover:text-ink-mute",
                  )}
                >
                  <span>Products</span>
                  <ChevronDown
                    class={cn(
                      "transition-transform duration-200",
                      megaOpen() ? "rotate-180" : "rotate-0",
                    )}
                  />
                </button>
              </div>

              <For each={NAV_ITEMS}>
                {(item) => {
                  const isActive = () => pathname() === item.to;
                  return (
                    <Link
                      to={item.to}
                      onMouseEnter={() => setMegaOpen(false)}
                      class={cn(
                        "px-3.5 py-2 text-[14px] leading-[14px] transition-colors duration-200",
                        overDarkFooter()
                          ? isActive()
                            ? "text-white"
                            : "text-white/70 hover:text-white"
                          : isActive()
                            ? "text-ink"
                            : "text-ink hover:text-ink-mute",
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                }}
              </For>
            </nav>
          </div>

          {/* Zero-duplication right actions: WhatsApp direct chat + Email inquiry modal */}
          <div class="flex items-center gap-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover hidden h-[34px] items-center justify-center rounded-[6px] px-3.5 text-[14px] transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] md:inline-flex"
            >
              WhatsApp
            </a>

            <button
              type="button"
              onClick={() => openInquiry()}
              class="bg-ink-charcoal hidden h-[34px] items-center justify-center rounded-[6px] px-3.5 text-[14px] text-white transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:bg-[#212121]/80 md:inline-flex"
            >
              Get started
            </button>

            <button
              type="button"
              aria-label={mobileOpen() ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen() ? "true" : "false"}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen((prev) => !prev)}
              class="border-hairline bg-paper text-ink hover:bg-stone flex h-9 w-9 items-center justify-center rounded-[6px] border transition-colors md:hidden"
            >
              <Show when={mobileOpen()} fallback={<IconMenu class="h-4 w-4" aria-hidden="true" />}>
                <X class="h-4 w-4" aria-hidden="true" />
              </Show>
            </button>
          </div>
        </div>

        {/* Floating Desktop Mega Menu */}
        <Show when={megaOpen()}>
          <div class="animate-megamenu-in pointer-events-none absolute inset-x-0 top-full hidden px-5 pt-1 md:block md:px-10 xl:px-16">
            <div
              ref={(el) => {
                panelRef = el;
              }}
              class="pointer-events-auto mx-auto grid max-w-[1312px] grid-cols-12 overflow-hidden rounded-[12px] border border-black/8 bg-white text-ink shadow-[0_24px_64px_-24px_rgba(12,10,8,0.18)]"
            >
              <div class="col-span-8 grid grid-cols-2 gap-10 p-8">
                <div>
                  <p class="text-ink-mute border-b border-black/8 pb-2.5 text-[10px] tracking-[0.18px] uppercase">
                    MOBILITY &amp; INDUSTRIAL
                  </p>
                  <div class="mt-4 space-y-2">
                    <For each={exportGroup}>
                      {(sector) => (
                        <button
                          type="button"
                          onClick={() => {
                            setMegaOpen(false);
                            openInquiry(sector.id);
                          }}
                          class="hover:bg-stone/70 flex w-full items-center gap-3.5 rounded-[8px] p-2 text-left transition-colors duration-150"
                        >
                          <span class="bg-stone flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px]">
                            <SectorMiniIcon id={sector.id} />
                          </span>
                          <div class="min-w-0">
                            <p class="text-ink text-[14px] leading-[18px]">{sector.label}</p>
                            <p class="text-ink-mute truncate text-[12px] leading-[17px]">
                              {sector.leadSpec}
                            </p>
                          </div>
                        </button>
                      )}
                    </For>
                  </div>
                </div>

                <div>
                  <p class="text-ink-mute border-b border-black/8 pb-2.5 text-[10px] tracking-[0.18px] uppercase">
                    LIVING &amp; BESPOKE OEM
                  </p>
                  <div class="mt-4 space-y-2">
                    <For each={buildGroup}>
                      {(sector) => (
                        <button
                          type="button"
                          onClick={() => {
                            setMegaOpen(false);
                            openInquiry(sector.id);
                          }}
                          class="hover:bg-stone/70 flex w-full items-center gap-3.5 rounded-[8px] p-2 text-left transition-colors duration-150"
                        >
                          <span class="bg-stone flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px]">
                            <SectorMiniIcon id={sector.id} />
                          </span>
                          <div class="min-w-0">
                            <p class="text-ink text-[14px] leading-[18px]">{sector.label}</p>
                            <p class="text-ink-mute truncate text-[12px] leading-[17px]">
                              {sector.leadSpec}
                            </p>
                          </div>
                        </button>
                      )}
                    </For>
                  </div>
                </div>
              </div>

              <div class="col-span-4 flex flex-col justify-between border-l border-black/6 bg-[#f8f7f5] p-8">
                <div>
                  <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">FEATURED</p>
                  <div class="bg-ramp-stage-mesh mt-4 flex h-[112px] flex-col items-center justify-center rounded-[10px] px-4 text-center">
                    <span class="text-ink text-[22px] tracking-[-0.02em]">Factory Desk</span>
                    <span class="text-ink-mute mt-0.5 text-[11px] tracking-[0.14px] uppercase">
                      BY LIMING · EST. 2006
                    </span>
                  </div>
                  <p class="text-ink mt-4 text-[14px] leading-[20px]">
                    Accompanied China Factory Visits
                  </p>
                  <p class="text-ink-mute mt-1 text-[13px] leading-[19px]">
                    Our bilingual team plans your industrial route and negotiates beside you inside
                    verified factories.
                  </p>
                </div>

                <Link
                  to="/services"
                  onClick={() => setMegaOpen(false)}
                  class="group text-ink mt-5 inline-flex items-center gap-1.5 text-[13px]"
                >
                  Explore sourcing standards
                  <ArrowRight class="ramp-arrow-hover h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Show>
      </div>

      {/* Mobile Navigation */}
      <Show when={mobileOpen()}>
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          class="border-hairline bg-paper border-b px-5 pt-2 pb-6 md:hidden"
        >
          <div class="divide-hairline mx-auto flex max-w-[1440px] flex-col divide-y">
            <Link
              to="/products"
              onClick={() => setMobileOpen(false)}
              class={cn(
                "flex items-center justify-between py-3.5 text-base",
                pathname() === "/products" ? "text-ink" : "text-ink-mute",
              )}
            >
              <span>Products</span>
              <span class="text-ink-mute-2 font-mono text-xs">01</span>
            </Link>
            <For each={NAV_ITEMS}>
              {(item) => {
                const isActive = () => pathname() === item.to;
                return (
                  <Link
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    class={cn(
                      "flex items-center justify-between py-3.5 text-base",
                      isActive() ? "text-ink" : "text-ink-mute",
                    )}
                  >
                    <span>{item.label}</span>
                    <span class="text-ink-mute-2 font-mono text-xs">{item.index}</span>
                  </Link>
                );
              }}
            </For>
          </div>

          <div class="mt-4 grid grid-cols-2 gap-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover inline-flex h-11 items-center justify-center rounded-[6px] text-sm transition-colors"
            >
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openInquiry();
              }}
              class="bg-ink-charcoal inline-flex h-11 items-center justify-center rounded-[6px] text-sm text-white transition-colors hover:bg-[#212121]/80"
            >
              Get started
            </button>
          </div>
        </nav>
      </Show>
    </header>
  );
}
