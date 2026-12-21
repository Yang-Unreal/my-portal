import { Link, useRouterState } from "@tanstack/solid-router";
import { createSignal, For, Show } from "solid-js";
import { BrandLogo } from "@/components/brand-logo";
import { IconMenu } from "@/components/icon-menu";
import { ArrowRight, X } from "@/components/icons";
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
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { openInquiry } = useInquiry();

  return (
    <header class="bg-canvas-sand/85 border-hairline text-ink sticky top-0 z-40 w-full border-b backdrop-blur-md">
      <div class="mx-auto flex h-[62px] w-full max-w-[1200px] items-center justify-between px-5 md:px-6">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          class="flex items-center transition-opacity duration-200 hover:opacity-75"
          aria-label="Liming Home"
        >
          <BrandLogo class="text-ink block h-auto w-28 sm:w-32" />
        </Link>

        <nav aria-label="Main navigation" class="hidden items-center gap-1 md:flex">
          <For each={NAV_ITEMS}>
            {(item) => {
              const isActive = () => pathname() === item.to;
              return (
                <Link
                  to={item.to}
                  class={cn(
                    "rounded-[8px] px-3 py-1.5 text-[15px] font-normal transition-colors duration-200",
                    isActive()
                      ? "bg-canvas text-ink border-hairline border"
                      : "text-ink-mute hover:text-ink",
                  )}
                >
                  {item.label}
                </Link>
              );
            }}
          </For>
        </nav>

        <div class="flex items-center gap-2.5">
          <Link
            to="/contact"
            class="text-ink-mute hover:text-ink hidden px-2.5 py-1.5 text-[14px] font-normal transition-colors duration-200 md:inline-flex"
          >
            Direct Contact
          </Link>

          <button
            type="button"
            onClick={() => openInquiry()}
            class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover hidden items-center justify-center gap-1.5 rounded-[12px] px-3 py-2 text-[14px] leading-none font-normal transition-colors duration-200 md:inline-flex"
          >
            Start Inquiry
            <ArrowRight class="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen() ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen() ? "true" : "false"}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
            class="border-hairline bg-canvas text-ink hover:bg-canvas-hover/60 flex h-9 w-9 items-center justify-center rounded-[10px] border transition-colors md:hidden"
          >
            <Show when={mobileOpen()} fallback={<IconMenu class="h-4 w-4" aria-hidden="true" />}>
              <X class="h-4 w-4" aria-hidden="true" />
            </Show>
          </button>
        </div>
      </div>

      <Show when={mobileOpen()}>
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          class="border-hairline bg-canvas-sand border-t px-5 pt-2 pb-6 md:hidden"
        >
          <div class="divide-hairline mx-auto flex max-w-[1200px] flex-col divide-y">
            <For each={NAV_ITEMS}>
              {(item) => {
                const isActive = () => pathname() === item.to;
                return (
                  <Link
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    class={cn(
                      "flex items-center justify-between py-3.5 text-base font-normal",
                      isActive() ? "text-ink" : "text-ink-mute",
                    )}
                  >
                    <span class="flex items-center gap-2.5">
                      <Show when={isActive()}>
                        <span
                          aria-hidden="true"
                          class="bg-ramp-lime inline-block h-2 w-2 rounded-full border border-ink/20"
                        />
                      </Show>
                      {item.label}
                    </span>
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
            class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover mt-4 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-[12px] text-sm font-normal transition-colors"
          >
            Start an Inquiry
            <ArrowRight class="h-4 w-4" aria-hidden="true" />
          </button>
        </nav>
      </Show>
    </header>
  );
}
