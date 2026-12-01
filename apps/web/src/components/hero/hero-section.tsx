import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { useState } from "react";
import { SECTORS, type SectorId, TRUST_PILLARS } from "./sectors";

interface HeroSectionProps {
  onOpenBrief: (sectorId?: SectorId) => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ onOpenBrief }: HeroSectionProps) {
  const [activeSectorId, setActiveSectorId] = useState<SectorId>("automobiles");
  const activeSector = SECTORS.find((sector) => sector.id === activeSectorId) ?? SECTORS[0];

  const scrollToSectors = () => {
    const element = document.getElementById("sectors-stage");
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section aria-label="Liming China Sourcing & Export Overview" className="w-full">
      {/* Upper Editorial Canvas — Warm Chalk */}
      <div className="bg-brand-chalk text-brand-visor">
        <div className="mx-auto max-w-360 px-5 pt-4 pb-12 sm:px-8 sm:pt-6 sm:pb-16 lg:px-12 lg:pb-20">
          {/* Architectural Provenance Datum */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="border-border flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t py-4 text-[11px] font-medium tracking-[0.18em] uppercase"
          >
            <div className="flex items-center gap-2.5">
              <span className="bg-brand-signal inline-block h-2 w-2 shrink-0" aria-hidden="true" />
              <span className="text-brand-visor">China Sourcing &amp; Export Partner</span>
            </div>
            <div className="text-muted-foreground flex items-center gap-4">
              <span>Est. 2006</span>
              <span aria-hidden="true">·</span>
              <span>Europe &amp; South America</span>
            </div>
          </motion.div>

          {/* Main Asymmetric Broadsheet Grid */}
          <div className="mt-6 grid grid-cols-1 items-end gap-y-10 lg:mt-10 lg:grid-cols-12 lg:gap-x-12">
            {/* Left 8 Columns — Monumental Display Statement */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
              className="lg:col-span-8"
            >
              <h1 className="text-brand-visor text-[clamp(2.6rem,5.7vw,5.4rem)] leading-[0.96] font-semibold tracking-[-0.038em]">
                Direct China sourcing,
                <br />
                managed on the
                <br />
                factory floor.
              </h1>
            </motion.div>

            {/* Right 4 Columns — Confident Positioning & Decisive CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: EASE_EDITORIAL }}
              className="flex flex-col items-start gap-7 lg:col-span-4 lg:pb-1"
            >
              <p className="text-muted-foreground max-w-md text-[15px] leading-[1.65] sm:text-base">
                Since 2006, Liming has connected international buyers with Chinese manufacturers
                across vehicles, machinery, furniture, and modular housing—guided by local
                knowledge, factory visits, and hands-on support.
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onOpenBrief(activeSector.id)}
                  className="bg-brand-signal text-brand-signal-foreground hover:bg-brand-signal/88 group inline-flex cursor-pointer items-center gap-3 px-6 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
                >
                  <span>Discuss a Sourcing Brief</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={scrollToSectors}
                  className="border-border text-brand-visor hover:border-brand-visor inline-flex cursor-pointer items-center gap-2 border px-5 py-3.5 text-xs font-medium tracking-[0.12em] uppercase transition-colors"
                >
                  <span>Five Sectors</span>
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Lower Full-Bleed Architectural Plinth — Visor Black */}
      <div id="sectors-stage" className="bg-brand-visor text-brand-chalk w-full">
        <div className="mx-auto max-w-360 px-5 sm:px-8 lg:px-12">
          {/* Dark Stage Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 py-4 text-[11px] font-medium tracking-[0.18em] uppercase">
            <span className="text-brand-moss">Industries We Source — 01 to 05</span>
            <span className="text-brand-chalk/55">Select a sector to inspect our on-site role</span>
          </div>

          {/* Interactive Sector Index + Editorial Dossier */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left 6 Columns — Pure Typographic Sector Index */}
            <div className="py-4 lg:col-span-6 lg:py-8 lg:pr-10">
              <ul className="divide-y divide-white/10" aria-label="Export industries">
                {SECTORS.map((sector) => {
                  const isActive = sector.id === activeSector.id;
                  return (
                    <li key={sector.id} className="relative">
                      <button
                        type="button"
                        onClick={() => setActiveSectorId(sector.id)}
                        aria-pressed={isActive}
                        className="group relative flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors sm:py-5"
                      >
                        {isActive && (
                          <motion.span
                            layoutId="sector-active-rail"
                            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                            className="bg-brand-signal absolute top-3 bottom-3 left-0 w-0.75"
                            aria-hidden="true"
                          />
                        )}

                        <div
                          className={`flex items-baseline gap-4 transition-transform duration-200 sm:gap-6 ${
                            isActive ? "translate-x-4" : "group-hover:translate-x-2"
                          }`}
                        >
                          <span
                            className={`font-mono text-xs tabular-nums transition-colors ${
                              isActive ? "text-brand-signal" : "text-brand-chalk/40"
                            }`}
                          >
                            {sector.index}
                          </span>
                          <span
                            className={`text-xl font-medium tracking-[-0.02em] transition-colors sm:text-2xl ${
                              isActive
                                ? "text-brand-chalk"
                                : "text-brand-chalk/60 group-hover:text-brand-chalk/90"
                            }`}
                          >
                            {sector.name}
                          </span>
                        </div>

                        <span
                          className={`hidden text-right text-xs tracking-wide transition-colors sm:inline-block ${
                            isActive ? "text-brand-moss" : "text-brand-chalk/35"
                          }`}
                        >
                          {sector.scope}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right 6 Columns — Fixed-Geometry Overlaid Sector Dossier (Zero Layout Shift) */}
            <div className="grid border-t border-white/12 py-8 lg:col-span-6 lg:border-t-0 lg:border-l lg:py-8 lg:pl-12">
              {SECTORS.map((sector) => {
                const isActive = sector.id === activeSector.id;
                return (
                  <motion.div
                    key={sector.id}
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                    }}
                    transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 flex flex-col justify-between gap-8 ${
                      isActive ? "pointer-events-auto relative z-10" : "pointer-events-none z-0"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-brand-moss text-[11px] font-medium tracking-[0.18em] uppercase">
                        {sector.focusLabel}
                      </span>
                      <span className="text-brand-chalk/45 shrink-0 font-mono text-xs tabular-nums">
                        SECTOR {sector.index} / 05
                      </span>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h3 className="text-brand-chalk text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                          {sector.name}
                        </h3>
                        <p className="text-brand-moss/85 mt-1.5 text-xs tracking-[0.04em] sm:text-sm">
                          {sector.scope}
                        </p>
                      </div>
                      <p className="text-brand-chalk/80 max-w-xl text-sm leading-[1.7] sm:text-[15px]">
                        {sector.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                      <div className="space-y-1">
                        <span className="text-brand-chalk/40 block text-[10px] font-medium tracking-[0.16em] uppercase">
                          On-Site Execution
                        </span>
                        <p className="text-brand-chalk/70 text-xs">{sector.groundSupport}</p>
                      </div>
                      <button
                        type="button"
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => onOpenBrief(sector.id)}
                        className="text-brand-signal hover:text-brand-chalk inline-flex shrink-0 cursor-pointer items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
                      >
                        <span>Inquire: {sector.name}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Integrated Four-Pillar Trust Ledger */}
          <div
            id="approach-ledger"
            className="grid grid-cols-1 gap-6 border-t border-white/12 py-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-9"
          >
            {TRUST_PILLARS.map((pillar) => (
              <div key={pillar.index} className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-brand-moss font-mono text-[11px] tabular-nums">
                    {pillar.index}
                  </span>
                  <h2 className="text-brand-chalk text-xs font-semibold tracking-[0.12em] uppercase">
                    {pillar.title}
                  </h2>
                </div>
                <p className="text-brand-chalk/60 text-xs leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
