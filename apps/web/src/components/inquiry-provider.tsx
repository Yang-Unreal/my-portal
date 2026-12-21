import type { JSX } from "@solidjs/web";
import { Portal } from "@solidjs/web";
import { createContext, createEffect, createSignal, Show, useContext } from "solid-js";
import { X } from "@/components/icons";
import { InquiryPanel } from "@/components/inquiry-panel";
import type { SectorId } from "@/config/site";

export type OpenInquiryOptions =
  | SectorId
  | null
  | {
      sector?: SectorId | null;
      email?: string;
    };

interface InquiryContextValue {
  openInquiry: (options?: OpenInquiryOptions) => void;
}

const InquiryContext = createContext<InquiryContextValue>();

export function useInquiry(): InquiryContextValue {
  const ctx = useContext(InquiryContext);
  if (!ctx) {
    throw new Error("useInquiry must be used within InquiryProvider");
  }
  return ctx;
}

export function InquiryProvider(props: { children: JSX.Element }) {
  const [open, setOpen] = createSignal(false);
  const [selectedSector, setSelectedSector] = createSignal<SectorId | null>(null);
  const [prefilledEmail, setPrefilledEmail] = createSignal("");

  const openInquiry = (options?: OpenInquiryOptions) => {
    if (typeof options === "object" && options !== null) {
      setSelectedSector(options.sector ?? null);
      setPrefilledEmail(options.email ?? "");
    } else {
      setSelectedSector(options ?? null);
      setPrefilledEmail("");
    }
    setOpen(true);
  };

  const closeInquiry = () => setOpen(false);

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
              class="bg-ink/35 fixed inset-0 cursor-default backdrop-blur-[2px]"
              onClick={closeInquiry}
            />

            <div
              role="dialog"
              aria-modal="true"
              aria-label="Start an inquiry"
              class="border-hairline bg-canvas text-ink animate-in fade-in zoom-in-95 relative z-50 max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-[12px] border p-6 duration-200 md:p-7"
            >
              <div class="flex items-start justify-between gap-4">
                <div>
                  <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
                    DIRECT CHINA SOURCING · SINCE 2006
                  </p>
                  <h2 class="text-ink mt-1.5 text-2xl tracking-[-0.01em] md:text-[28px] md:leading-[32px]">
                    Start an inquiry.{" "}
                    <span class="text-ink-mute">Direct to our sourcing desk.</span>
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Close inquiry dialog"
                  class="border-hairline bg-canvas-sand text-ink hover:bg-canvas-hover flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border transition-colors"
                  onClick={closeInquiry}
                >
                  <X class="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div class="mt-6">
                <InquiryPanel
                  defaultSector={selectedSector()}
                  defaultEmail={prefilledEmail()}
                  onActionComplete={closeInquiry}
                />
              </div>
            </div>
          </div>
        </Portal>
      </Show>
    </InquiryContext>
  );
}
