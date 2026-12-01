import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SECTORS, type SectorId } from "./sectors";

interface SourcingBriefDrawerProps {
  open: boolean;
  initialSector?: SectorId;
  onClose: () => void;
}

const MARKETS = ["Europe", "South America", "Other International Market"] as const;

export function SourcingBriefDrawer({ open, initialSector, onClose }: SourcingBriefDrawerProps) {
  const [selectedSector, setSelectedSector] = useState<SectorId>(initialSector ?? "automobiles");
  const [selectedMarket, setSelectedMarket] = useState<(typeof MARKETS)[number]>("Europe");
  const [companyName, setCompanyName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialSector) {
      setSelectedSector(initialSector);
    }
  }, [initialSector]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!companyName.trim() || !workEmail.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setCompanyName("");
    setWorkEmail("");
    setNotes("");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Sourcing Brief Inquiry"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={resetAndClose}
            className="bg-brand-visor/65 fixed inset-0 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="bg-brand-chalk text-brand-visor border-border relative z-10 flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto border-l p-6 sm:p-10"
          >
            <div>
              <div className="border-border flex items-start justify-between border-b pb-6">
                <div>
                  <p className="text-muted-foreground text-[11px] font-medium tracking-[0.2em] uppercase">
                    Liming · China Sourcing Brief
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                    Outline your sourcing scope
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={resetAndClose}
                  aria-label="Close sourcing brief"
                  className="border-border text-brand-visor hover:bg-brand-visor hover:text-brand-chalk flex h-10 w-10 cursor-pointer items-center justify-center border transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {submitted ? (
                <div className="mt-10 space-y-6">
                  <div className="bg-brand-visor text-brand-chalk p-7">
                    <div className="bg-brand-signal text-brand-signal-foreground inline-flex h-8 w-8 items-center justify-center">
                      <Check className="h-4 w-4" />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold tracking-tight">
                      Brief prepared for {companyName}
                    </h3>
                    <p className="text-brand-chalk/75 mt-3 text-sm leading-relaxed">
                      Your sourcing summary covering{" "}
                      <span className="text-brand-signal font-medium">
                        {SECTORS.find((s) => s.id === selectedSector)?.name}
                      </span>{" "}
                      for <span className="text-brand-chalk font-medium">{selectedMarket}</span> is
                      ready for factory coordination review.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="border-brand-visor text-brand-visor hover:bg-brand-visor hover:text-brand-chalk cursor-pointer border px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
                  >
                    Return to Homepage
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-7">
                  <div>
                    <p className="text-muted-foreground mb-3 text-[11px] font-medium tracking-[0.16em] uppercase">
                      01 · Select Industry
                    </p>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {SECTORS.map((sector) => {
                        const active = selectedSector === sector.id;
                        return (
                          <button
                            key={sector.id}
                            type="button"
                            onClick={() => setSelectedSector(sector.id)}
                            className={`cursor-pointer border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                              active
                                ? "border-brand-visor bg-brand-visor text-brand-chalk"
                                : "border-border text-brand-visor hover:border-brand-visor/50 bg-white/70"
                            }`}
                          >
                            <span
                              className={`mr-1.5 font-mono text-[10px] ${
                                active ? "text-brand-signal" : "text-muted-foreground"
                              }`}
                            >
                              {sector.index}
                            </span>
                            {sector.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-muted-foreground mb-3 text-[11px] font-medium tracking-[0.16em] uppercase">
                      02 · Destination Market
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {MARKETS.map((market) => {
                        const active = selectedMarket === market;
                        return (
                          <button
                            key={market}
                            type="button"
                            onClick={() => setSelectedMarket(market)}
                            className={`cursor-pointer border px-3.5 py-2 text-xs font-medium transition-colors ${
                              active
                                ? "border-brand-visor bg-brand-visor text-brand-chalk"
                                : "border-border text-brand-visor hover:border-brand-visor/50 bg-white/70"
                            }`}
                          >
                            {market}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="brief-company"
                        className="text-muted-foreground mb-2 block text-[11px] font-medium tracking-[0.16em] uppercase"
                      >
                        Company Name *
                      </label>
                      <input
                        id="brief-company"
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.currentTarget.value)}
                        placeholder="Your organization"
                        className="border-border focus:border-brand-visor w-full border bg-white px-3.5 py-2.5 text-sm transition-colors outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="brief-email"
                        className="text-muted-foreground mb-2 block text-[11px] font-medium tracking-[0.16em] uppercase"
                      >
                        Work Email *
                      </label>
                      <input
                        id="brief-email"
                        type="email"
                        required
                        value={workEmail}
                        onChange={(e) => setWorkEmail(e.currentTarget.value)}
                        placeholder="name@company.com"
                        className="border-border focus:border-brand-visor w-full border bg-white px-3.5 py-2.5 text-sm transition-colors outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="brief-notes"
                      className="text-muted-foreground mb-2 block text-[11px] font-medium tracking-[0.16em] uppercase"
                    >
                      Project Specifications & Requirements
                    </label>
                    <textarea
                      id="brief-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.currentTarget.value)}
                      placeholder="Product type, target specifications, factory visit plans, or export requirements…"
                      className="border-border focus:border-brand-visor w-full resize-none border bg-white px-3.5 py-2.5 text-sm transition-colors outline-none"
                    />
                  </div>

                  <div className="border-border flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-muted-foreground text-xs">
                      Est. 2006 · Hands-on China sourcing support
                    </p>
                    <button
                      type="submit"
                      className="bg-brand-signal text-brand-signal-foreground hover:bg-brand-signal/90 inline-flex cursor-pointer items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
                    >
                      Prepare Inquiry
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
