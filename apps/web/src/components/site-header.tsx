import { Link, useRouterState } from "@tanstack/solid-router";
import { createEffect, createSignal, For, Show } from "solid-js";
import { BrandLogo } from "@/components/brand-logo";
import { IconMenu } from "@/components/icon-menu";
import { X } from "@/components/icons";
import { useInquiry } from "@/components/inquiry-provider";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { to: "/products", label: "Products", index: "01" },
  { to: "/services", label: "Services", index: "02" },
  { to: "/about", label: "About", index: "03" },
  { to: "/contact", label: "Contact", index: "04" },
] as const;

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = createSignal(false);
  const [showBanner, setShowBanner] = createSignal(true);
  const [overDarkFooter, setOverDarkFooter] = createSignal(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { openInquiry } = useInquiry();

  // Switch header glass polarity when scrolling over the #1a1919 dark footer
  createEffect(
    () => pathname(),
    () => {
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

  return (
    <header class="sticky top-0 z-40 w-full">
      {/* Top Announcement Bar */}
      <Show when={showBanner()}>
        <div class="bg-ink relative flex h-9 items-center justify-center px-10 text-[13px] text-white">
          <p class="truncate text-center">
            20 years connecting Europe &amp; South America directly with audited Chinese OEMs.{" "}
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
          "transition-colors duration-150 backdrop-blur-[25px]",
          overDarkFooter()
            ? "bg-[#212121]/35 text-white"
            : "bg-white/65 text-ink",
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
              <BrandLogo class="block h-auto w-[108px]" />
            </Link>

            <nav aria-label="Main navigation" class="hidden items-center gap-1 md:flex">
              <For each={NAV_ITEMS}>
                {(item) => {
                  const isActive = () => pathname() === item.to;
                  return (
                    <Link
                      to={item.to}
                      class={cn(
                        "px-3.5 py-2 text-[14px] leading-[14px] transition-colors duration-240 ease-[cubic-bezier(0.45,0.05,0.55,0.95)]",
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

          <div class="flex items-center gap-2">
            <Link
              to="/contact"
              class={cn(
                "hidden h-[34px] items-center justify-center rounded-[6px] px-3 text-[14px] transition-colors duration-300 md:inline-flex",
                overDarkFooter()
                  ? "text-white hover:bg-white/10"
                  : "border-hairline border bg-white/80 text-ink hover:bg-stone",
              )}
            >
              Contact
            </Link>

            <Link
              to="/products"
              class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover hidden h-[34px] items-center justify-center rounded-[6px] px-3.5 text-[14px] transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] md:inline-flex"
            >
              See sectors
            </Link>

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
      </div>

      <Show when={mobileOpen()}>
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          class="border-hairline bg-paper border-b px-5 pt-2 pb-6 md:hidden"
        >
          <div class="divide-hairline mx-auto flex max-w-[1440px] flex-col divide-y">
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

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openInquiry();
            }}
            class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover mt-4 inline-flex h-11 w-full items-center justify-center rounded-[6px] text-sm transition-colors"
          >
            Get started
          </button>
        </nav>
      </Show>
    </header>
  );
}
