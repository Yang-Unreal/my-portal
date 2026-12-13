import type { JSX } from "@solidjs/web";
import { Portal } from "@solidjs/web";
import { createContext, createEffect, createSignal, Show, useContext } from "solid-js";
import { X } from "@/components/icons";
import { InquiryPanel } from "@/components/inquiry-panel";
import type { SectorId } from "@/config/site";

interface InquiryContextValue {
  openInquiry: (sector?: SectorId | null) => void;
}

const InquiryContext = createContext<InquiryContextValue>();

export function useInquiry(): InquiryContextValue {
  return useContext(InquiryContext);
}

export function InquiryProvider(props: { children: JSX.Element }) {
  const [open, setOpen] = createSignal(false);
  const [selectedSector, setSelectedSector] = createSignal<SectorId | null>(null);

  const openInquiry = (sector?: SectorId | null) => {
    setSelectedSector(sector ?? null);
    setOpen(true);
  };

  const closeInquiry = () => setOpen(false);

  // Keep the Escape listener in sync with the dialog's open state and tear it
  // down when the dialog closes or the provider disposes.
  createEffect(
    () => open(),
    (isOpen) => {
      if (!isOpen) return;
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") closeInquiry();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    },
  );

  return (
    <InquiryContext value={{ openInquiry }}>
      {props.children}

      <Show when={open()}>
        <Portal mount={document.body}>
          <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
            <button
              type="button"
              aria-label="Close inquiry dialog"
              class="bg-brand-visor/45 fixed inset-0 cursor-default backdrop-blur-[2px]"
              onClick={closeInquiry}
            />

            <div
              role="dialog"
              aria-modal="true"
              aria-label="Start an inquiry"
              class="border-brand-visor/15 bg-brand-chalk text-brand-visor animate-in fade-in zoom-in-95 relative z-50 max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-xl border p-5 shadow-2xl duration-200 md:p-7"
            >
              <div class="flex items-start justify-between gap-4">
                <div>
                  <p class="text-muted-foreground text-[11px] font-medium tracking-[0.2em] uppercase">
                    DIRECT CHINA SOURCING · SINCE 2006
                  </p>
                  <h2 class="font-display text-brand-visor mt-1 text-2xl font-extrabold tracking-tight uppercase md:text-3xl">
                    START AN INQUIRY
                  </h2>
                  <p class="text-brand-visor/70 mt-1 text-xs leading-relaxed">
                    Choose WhatsApp for instant response or leave your email for a direct reply.
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close inquiry dialog"
                  class="border-brand-visor/15 bg-card text-brand-visor hover:bg-brand-visor/[0.05] flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors"
                  onClick={closeInquiry}
                >
                  <X class="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div class="mt-5">
                <InquiryPanel defaultSector={selectedSector()} onActionComplete={closeInquiry} />
              </div>
            </div>
          </div>
        </Portal>
      </Show>
    </InquiryContext>
  );
}
