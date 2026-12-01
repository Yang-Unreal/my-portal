import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div className="bg-brand-chalk text-brand-visor flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 py-12 md:px-6 md:py-16">
        <p className="text-muted-foreground text-xs tracking-[0.14em] uppercase">02 / SERVICES</p>
        <h1 className="font-display text-brand-visor mt-3 text-4xl leading-[0.95] font-extrabold tracking-[-0.02em] uppercase md:text-6xl">
          SOURCING, AUDITS &amp; ON-SITE FACTORY VISITS
        </h1>
        <p className="text-brand-visor/75 mt-5 max-w-2xl text-base leading-relaxed">
          From supplier verification and price negotiation to personally accompanying you to
          factories across China—end-to-end execution built on 20 years of trust.
        </p>
      </main>
    </div>
  );
}
