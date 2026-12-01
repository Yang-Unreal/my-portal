import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useInquiry } from "@/components/inquiry-provider";
import { SiteHeader } from "@/components/site-header";
import { SECTORS } from "@/config/site";

export const Route = createFileRoute("/products")({
  component: ProductsPage,
});

function ProductsPage() {
  const { openInquiry } = useInquiry();

  return (
    <div className="bg-brand-chalk text-brand-visor flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 py-12 md:px-6 md:py-16">
        <p className="text-muted-foreground text-xs tracking-[0.14em] uppercase">
          01 / PRODUCTS &amp; SECTORS
        </p>
        <h1 className="font-display text-brand-visor mt-3 text-4xl leading-[0.95] font-extrabold tracking-[-0.02em] uppercase md:text-6xl">
          SIX CORE EXPORT SECTORS
        </h1>
        <div className="border-brand-visor/12 mt-10 grid grid-cols-1 border-t border-l sm:grid-cols-2 lg:grid-cols-3">
          {SECTORS.map((sector) => (
            <div
              key={sector.id}
              className="border-brand-visor/12 flex flex-col justify-between border-r border-b p-6 md:p-8"
            >
              <div>
                <span className="text-muted-foreground font-mono text-xs">{sector.code}</span>
                <h2 className="font-display mt-3 text-2xl font-bold uppercase">{sector.label}</h2>
                <p className="text-brand-visor/70 mt-2 text-sm leading-relaxed">
                  {sector.shortDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => openInquiry(sector.id)}
                className="text-brand-visor hover:text-brand-olive-accent mt-6 inline-flex w-fit items-center gap-1.5 text-xs font-semibold tracking-wide uppercase transition-colors"
              >
                Inquire {sector.label}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
