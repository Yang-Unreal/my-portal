"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { createContext, type ReactNode, useCallback, useContext, useState } from "react";
import { InquiryPanel } from "@/components/inquiry-panel";
import type { SectorId } from "@/config/site";

interface InquiryContextValue {
  openInquiry: (sector?: SectorId | null) => void;
}

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function useInquiry(): InquiryContextValue {
  const ctx = useContext(InquiryContext);
  if (!ctx) {
    throw new Error("useInquiry must be used within InquiryProvider");
  }
  return ctx;
}

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [selectedSector, setSelectedSector] = useState<SectorId | null>(null);
  const [sessionKey, setSessionKey] = useState(0);

  const openInquiry = useCallback((sector: SectorId | null = null) => {
    setSelectedSector(sector);
    setSessionKey((prev) => prev + 1);
    setOpen(true);
  }, []);

  return (
    <InquiryContext.Provider value={{ openInquiry }}>
      {children}

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Backdrop className="bg-brand-visor/45 fixed inset-0 z-50 backdrop-blur-[2px] transition-opacity duration-150 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
          <Dialog.Popup className="border-brand-visor/15 bg-brand-chalk text-brand-visor fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border p-5 shadow-2xl transition-all duration-150 outline-none data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-muted-foreground text-[11px] tracking-[0.14em] uppercase">
                  DIRECT CHINA SOURCING · SINCE 2006
                </p>
                <Dialog.Title className="font-display text-brand-visor mt-1 text-2xl font-extrabold tracking-tight uppercase md:text-3xl">
                  START AN INQUIRY
                </Dialog.Title>
                <Dialog.Description className="text-brand-visor/70 mt-1 text-xs leading-relaxed">
                  Choose WhatsApp for instant response or leave your email for a direct reply.
                </Dialog.Description>
              </div>

              <Dialog.Close
                aria-label="Close inquiry dialog"
                className="border-brand-visor/15 bg-card text-brand-visor hover:bg-brand-visor/[0.05] flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </Dialog.Close>
            </div>

            <div className="mt-5">
              <InquiryPanel
                key={sessionKey}
                defaultSector={selectedSector}
                onActionComplete={() => setOpen(false)}
              />
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </InquiryContext.Provider>
  );
}
