import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BrandIcon } from "@/components/brand-icon";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

function HomeComponent() {
  return (
    <div className="bg-brand-chalk text-brand-visor flex min-h-dvh flex-col justify-between">
      <SiteHeader />

      <main className="relative flex flex-1 items-center justify-center px-5 md:px-6">
        <BrandIcon className="text-brand-visor/[0.055] pointer-events-none absolute -z-10 h-auto w-[280px] md:w-[420px]" />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center"
        >
          <h1 className="font-display text-brand-visor mb-6 text-5xl leading-[0.95] font-bold tracking-tight uppercase sm:text-7xl md:text-8xl">
            DIRECT FROM CHINA
            <br />
            TRUSTED LIKE FAMILY
          </h1>

          <Button variant="signal" className="mt-8 h-11 rounded-lg px-7 text-sm md:h-12 md:px-8">
            Start an Inquiry
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </motion.div>
      </main>

      <div className="flex w-full flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:justify-between md:px-6 md:pb-7">
        <div className="flex flex-col gap-1">
          <span className="text-muted-foreground text-[11px] tracking-widest uppercase">
            20 YEARS · CHINA SOURCING &amp; EXPORT
          </span>
          <span className="font-display text-brand-visor text-sm font-bold tracking-wide uppercase sm:text-base">
            AUTOS · MOTO · MACHINERY · FURNITURE · MODULAR · CUSTOM
          </span>
        </div>

        <div className="flex flex-col gap-1 sm:text-right">
          <span className="text-muted-foreground text-[11px] tracking-widest uppercase">
            SINCE 2006
          </span>
          <span className="font-display text-brand-visor text-sm font-bold tracking-wide uppercase sm:text-base">
            EUROPE &amp; SOUTH AMERICA
          </span>
        </div>
      </div>
    </div>
  );
}
