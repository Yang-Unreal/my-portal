import { createFileRoute } from "@tanstack/solid-router";
import { createSignal, onSettled, Show } from "solid-js";
import { toast } from "solid-sonner";
import { Check, Copy } from "@/components/icons";
import { InquiryPanel } from "@/components/inquiry-panel";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_CONTACT } from "@/config/site";
import { playHeroReveal } from "@/lib/motion";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

type CopyField = "whatsapp" | "email";

function ContactPage() {
  const [copiedField, setCopiedField] = createSignal<CopyField | null>(null);
  let resetTimer: ReturnType<typeof setTimeout> | undefined;
  let contentRef: HTMLElement | undefined;

  onSettled(() => {
    const cleanReveal = playHeroReveal(contentRef);
    return () => {
      cleanReveal?.();
      if (resetTimer) clearTimeout(resetTimer);
    };
  });

  const handleCopy = async (value: string, field: CopyField) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      toast.success(`Copied: ${value}`);
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => setCopiedField(null), 2000);
    } catch {
      toast.error(`Please copy manually: ${value}`);
    }
  };

  return (
    <div class="bg-canvas-sand text-ink flex min-h-dvh flex-col">
      <SiteHeader />

      <main
        ref={contentRef}
        class="mx-auto w-full max-w-[1200px] flex-1 px-5 py-14 md:px-6 md:py-20"
      >
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div data-hero-item="" class="lg:col-span-5">
            <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">04 · CONTACT</p>
            <h1 class="text-ink mt-3 text-[38px] leading-[42px] tracking-[-0.01em] md:text-[48px] md:leading-[50px]">
              Start an inquiry.{" "}
              <span class="text-ink-mute block sm:inline">Talk directly with China.</span>
            </h1>
            <p class="text-ink-mute mt-4 max-w-md text-[16px] leading-[24px]">
              Reach our sourcing team directly via WhatsApp or Business Email for quotations, OEM
              matching, and on-site factory visit scheduling.
            </p>

            <div class="border-hairline divide-hairline mt-8 divide-y border-t border-b">
              <div class="flex items-center justify-between py-4">
                <div>
                  <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
                    WhatsApp Direct
                  </p>
                  <p class="text-ink mt-1 font-mono text-[14px]">
                    {SITE_CONTACT.whatsappDisplay}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_CONTACT.whatsappDisplay, "whatsapp")}
                  class="border-hairline bg-canvas text-ink hover:bg-canvas-hover/60 inline-flex h-8 items-center gap-1.5 rounded-[8px] border px-3 text-[12px] transition-colors"
                >
                  <Show
                    when={copiedField() === "whatsapp"}
                    fallback={<Copy class="h-3.5 w-3.5" aria-hidden="true" />}
                  >
                    <Check class="text-success h-3.5 w-3.5" aria-hidden="true" />
                  </Show>
                  {copiedField() === "whatsapp" ? "Copied" : "Copy"}
                </button>
              </div>

              <div class="flex items-center justify-between py-4">
                <div>
                  <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
                    Business Email
                  </p>
                  <p class="text-ink mt-1 font-mono text-[14px]">{SITE_CONTACT.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_CONTACT.email, "email")}
                  class="border-hairline bg-canvas text-ink hover:bg-canvas-hover/60 inline-flex h-8 items-center gap-1.5 rounded-[8px] border px-3 text-[12px] transition-colors"
                >
                  <Show
                    when={copiedField() === "email"}
                    fallback={<Copy class="h-3.5 w-3.5" aria-hidden="true" />}
                  >
                    <Check class="text-success h-3.5 w-3.5" aria-hidden="true" />
                  </Show>
                  {copiedField() === "email" ? "Copied" : "Copy"}
                </button>
              </div>

              <div class="py-4">
                <p class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">
                  Markets &amp; Heritage
                </p>
                <p class="text-ink mt-1 text-[14px]">
                  China Direct Export · Europe &amp; South America · Since 2006
                </p>
              </div>
            </div>
          </div>

          <div data-hero-item="" class="lg:col-span-7">
            <div class="border-hairline bg-canvas rounded-[12px] border p-6 md:p-8">
              <InquiryPanel />
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
