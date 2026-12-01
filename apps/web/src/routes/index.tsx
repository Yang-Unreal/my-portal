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
    <div className="bg-brand-chalk text-brand-visor flex min-h-dvh flex-col justify-between overflow-x-hidden">
      <SiteHeader />

      {showPreloader && <IntroPreloader heroRef={heroRef} onDone={handleIntroDone} />}

      <main className="relative flex flex-1 items-center justify-center px-5 py-10 md:px-8">
        <BrandIcon
          aria-hidden="true"
          className="text-brand-visor/[0.045] pointer-events-none absolute -z-10 h-auto w-[260px] sm:w-[380px] md:w-[520px] lg:w-[600px]"
        />

        <div
          ref={heroRef}
          className="relative z-10 flex w-full max-w-7xl flex-col items-center text-center"
        >
          <h1 className="font-display text-brand-visor text-[clamp(2.35rem,9.5vw,9.25rem)] leading-[0.88] font-extrabold tracking-[-0.02em] uppercase">
            <span className="block">DIRECT FROM CHINA</span>{" "}
            <span className="block">TRUSTED LIKE FAMILY</span>
          </h1>

          <Button
            variant="signal"
            className="mt-7 h-11 rounded-lg px-7 text-sm font-semibold md:mt-9 md:h-13 md:px-9 md:text-[15px]"
          >
            Start an Inquiry
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>
      </main>

      <footer className="flex w-full flex-col gap-3 px-5 pb-5 sm:flex-row sm:items-end sm:justify-between md:px-6 md:pb-7">
        <div className="flex flex-col gap-0.5 md:gap-1">
          <span className="text-muted-foreground text-[11px] tracking-[0.14em] uppercase md:text-xs">
            20 YEARS · CHINA SOURCING &amp; EXPORT
          </span>
          <span className="font-display text-brand-visor text-[13px] font-bold tracking-wide uppercase sm:text-base lg:text-lg xl:text-xl">
            AUTOS · MOTOS · MACHINERY · FURNITURE · MODULAR HOUSES · CUSTOM
          </span>
        </div>

        <div className="flex flex-col gap-0.5 sm:text-right md:gap-1">
          <span className="text-muted-foreground text-[11px] tracking-[0.14em] uppercase md:text-xs">
            SINCE 2006
          </span>
          <span className="font-display text-brand-visor text-[13px] font-bold tracking-wide uppercase sm:text-base lg:text-lg xl:text-xl">
            EUROPE &amp; SOUTH AMERICA
          </span>
        </div>
      </footer>
    </div>
  );
}
