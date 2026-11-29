import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { BrandIcon } from "@/components/brand-icon";
import { hasIntroPlayed, IntroPreloader } from "@/components/intro-preloader";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

function HomeComponent() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [showPreloader, setShowPreloader] = useState(() => !hasIntroPlayed());

  const handleIntroDone = useCallback(() => {
    setShowPreloader(false);
  }, []);

  return (
    <div className="bg-brand-chalk text-brand-visor flex min-h-dvh flex-col justify-between">
      <SiteHeader />

      {showPreloader && <IntroPreloader heroRef={heroRef} onDone={handleIntroDone} />}

      <main className="relative flex flex-1 items-center justify-center px-5 md:px-6">
        <BrandIcon className="text-brand-visor/5.5 pointer-events-none absolute -z-10 h-auto w-70 md:w-105" />

        <div
          ref={heroRef}
          className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center"
        >
<h1 className="font-display text-brand-visor mb-6 text-5xl leading-[0.95] font-bold tracking-tight uppercase sm:text-7xl md:text-8xl">
            <span className="block">DIRECT FROM CHINA</span>{" "}
            <span className="block">TRUSTED LIKE FAMILY</span>
          </h1>

          <Button variant="signal" className="mt-8 h-11 rounded-lg px-7 text-sm md:h-12 md:px-8">
            Start an Inquiry
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>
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