import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, X } from "lucide-react";
import { useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { IconMenu } from "@/components/icon-menu";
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
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { openInquiry } = useInquiry();

  return (
    <header className="bg-brand-chalk/90 border-brand-visor/10 text-brand-visor sticky top-0 z-40 w-full border-b backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-3 md:px-6 md:py-3.5">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center"
          aria-label="Liming Home"
        >
          <BrandLogo className="block h-auto w-32 sm:w-36 md:w-40" />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-2 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "rounded-lg px-3.5 py-1.5 text-[13px] tracking-[-0.01em] transition-colors",
                  isActive
                    ? "bg-brand-visor/[0.045] text-brand-visor font-semibold"
                    : "text-brand-visor/65 hover:bg-brand-visor/[0.035] hover:text-brand-visor font-medium",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openInquiry()}
            className="bg-brand-visor text-brand-chalk hover:bg-brand-olive hidden h-9 items-center justify-center gap-1.5 rounded-lg px-4 text-xs font-semibold tracking-wide transition-colors md:inline-flex"
          >
            Start Inquiry
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="border-brand-visor/20 bg-brand-chalk text-brand-visor hover:bg-brand-visor/[0.04] flex h-9 w-9 items-center justify-center rounded-lg border transition-colors md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <IconMenu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-brand-visor/10 bg-brand-chalk border-t px-5 pt-2 pb-5 shadow-[0_12px_32px_-12px_rgba(17,17,12,0.12)] md:hidden"
        >
          <div className="divide-brand-visor/10 mx-auto flex max-w-[1440px] flex-col divide-y">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-between py-3.5 text-base tracking-[-0.01em]",
                    isActive ? "text-brand-visor font-semibold" : "text-brand-visor/70 font-medium",
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="bg-brand-olive-accent h-1.5 w-1.5 rounded-full"
                      />
                    )}
                    {item.label}
                  </span>
                  <span className="text-muted-foreground font-mono text-xs">{item.index}</span>
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openInquiry();
            }}
            className={cn(
              buttonVariants({ variant: "signal" }),
              "mt-4 h-11 w-full rounded-lg text-sm font-semibold",
            )}
          >
            Start an Inquiry
            <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
          </button>
        </nav>
      )}
    </header>
  );
}
