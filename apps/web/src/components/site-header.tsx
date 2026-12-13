import { Link, useRouterState } from "@tanstack/solid-router";
import { createSignal, For, Show } from "solid-js";
import { BrandLogo } from "@/components/brand-logo";
import { IconMenu } from "@/components/icon-menu";
import { ArrowRight, X } from "@/components/icons";
import { useInquiry } from "@/components/inquiry-provider";
import { buttonVariants } from "@/components/ui/button";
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
    <header class="bg-brand-chalk/90 border-brand-visor/10 text-brand-visor sticky top-0 z-40 w-full border-b backdrop-blur-md">
      <div class="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-3 md:px-6 md:py-3.5">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          class="flex items-center"
          aria-label="Liming Home"
        >
          <BrandLogo class="block h-auto w-32 sm:w-36 md:w-40" />
        </Link>

        <nav aria-label="Main navigation" class="hidden items-center gap-2 md:flex">
          <For each={NAV_ITEMS}>
            {(item) => {
              const isActive = () => pathname() === item.to;
              return (
                <Link
                  to={item.to}
                  class={cn(
                    "rounded-lg px-3.5 py-1.5 text-[13px] tracking-[-0.01em] transition-colors",
                    isActive()
                      ? "bg-brand-visor/[0.045] text-brand-visor font-semibold"
                      : "text-brand-visor/65 hover:bg-brand-visor/[0.035] hover:text-brand-visor font-medium",
                  )}
                >
                  {item.label}
                </Link>
              );
            }}
          </For>
        </nav>

        <div class="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openInquiry()}
            class="bg-brand-visor text-brand-chalk hover:bg-brand-olive hidden h-9 items-center justify-center gap-1.5 rounded-lg px-4 text-xs font-semibold tracking-wide transition-colors md:inline-flex"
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
            class="border-brand-visor/20 bg-brand-chalk text-brand-visor hover:bg-brand-visor/[0.04] flex h-9 w-9 items-center justify-center rounded-lg border transition-colors md:hidden"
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
          class="border-brand-visor/10 bg-brand-chalk border-t px-5 pt-2 pb-5 shadow-[0_12px_32px_-12px_rgba(17,17,12,0.12)] md:hidden"
        >
          <div class="divide-brand-visor/10 mx-auto flex max-w-[1440px] flex-col divide-y">
            <For each={NAV_ITEMS}>
              {(item) => {
                const isActive = () => pathname() === item.to;
                return (
                  <Link
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    class={cn(
                      "flex items-center justify-between py-3.5 text-base tracking-[-0.01em]",
                      isActive()
                        ? "text-brand-visor font-semibold"
                        : "text-brand-visor/70 font-medium",
                    )}
                  >
                    <span class="flex items-center gap-2.5">
                      <Show when={isActive()}>
                        <span
                          aria-hidden="true"
                          class="bg-brand-olive-accent h-1.5 w-1.5 rounded-full"
                        />
                      </Show>
                      {item.label}
                    </span>
                    <span class="text-muted-foreground font-mono text-xs">{item.index}</span>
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
            class={cn(buttonVariants({ variant: "signal" }), "mt-4 h-11 w-full rounded-lg text-sm")}
          >
            Start an Inquiry
            <ArrowRight class="ml-1.5 h-4 w-4" aria-hidden="true" />
          </button>
        </nav>
      </Show>
    </header>
  );
}
