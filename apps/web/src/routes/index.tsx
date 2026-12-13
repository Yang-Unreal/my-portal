import { createFileRoute } from "@tanstack/solid-router";
import { createSignal } from "solid-js";
import { ArrowRight } from "@/components/icons";
import { useInquiry } from "@/components/inquiry-provider";
import { hasIntroPlayed, IntroPreloader } from "@/components/intro-preloader";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

function HomeComponent() {
  const [showPreloader, setShowPreloader] = createSignal(!hasIntroPlayed());
  const { openInquiry } = useInquiry();

  return (
    <div class="bg-brand-chalk text-brand-visor flex min-h-dvh flex-col justify-between overflow-x-clip">
      <SiteHeader />

      {showPreloader() && <IntroPreloader onDone={() => setShowPreloader(false)} />}

      <main class="relative flex flex-1 items-center justify-center px-5 py-10 md:px-6">
        <div class="flex w-full max-w-7xl flex-col items-center text-center">
          <h1 class="font-display text-brand-visor text-[clamp(2.35rem,7.6vw,7.25rem)] leading-[0.9] font-extrabold tracking-[-0.02em] uppercase">
            <span class="block">DIRECT FROM CHINA</span>{" "}
            <span class="block">TRUSTED LIKE FAMILY</span>
          </h1>

          <Button
            variant="signal"
            onClick={() => openInquiry()}
            class="mt-6 h-10 rounded-lg px-6 text-[13px] font-semibold md:mt-8 md:h-11 md:px-7 md:text-sm"
          >
            Start an Inquiry
            <ArrowRight class="ml-1.5 h-4 w-4" />
          </Button>
        </div>
      </main>

      <footer class="mx-auto flex w-full max-w-[1440px] flex-col gap-3 px-5 pb-5 sm:flex-row sm:items-end sm:justify-between md:px-6 md:pb-7">
        <div class="flex flex-col gap-0.5 md:gap-1">
          <span class="text-[10px] tracking-[0.14em] uppercase md:text-[11px]">
            20 YEARS · CHINA SOURCING &amp; EXPORT
          </span>
          <span class="font-display text-brand-visor text-[13px] font-bold tracking-wide uppercase sm:text-sm md:text-base lg:text-[17px]">
            AUTOS · MOTOS · MACHINERY · FURNITURE · MODULAR HOUSES · CUSTOM
          </span>
        </div>

        <div class="flex flex-col gap-0.5 sm:text-right md:gap-1">
          <span class="text-[10px] tracking-[0.14em] uppercase md:text-[11px]">SINCE 2006</span>
          <span class="font-display text-brand-visor text-[13px] font-bold tracking-wide uppercase sm:text-sm md:text-base lg:text-[17px]">
            EUROPE &amp; SOUTH AMERICA
          </span>
        </div>
      </footer>
    </div>
  );
}
