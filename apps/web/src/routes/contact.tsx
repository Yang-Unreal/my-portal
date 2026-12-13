import { createFileRoute } from "@tanstack/solid-router";
import { createSignal, onSettled, Show } from "solid-js";
import { toast } from "solid-sonner";
import { Check, Copy } from "@/components/icons";
import { InquiryPanel } from "@/components/inquiry-panel";
import { SiteHeader } from "@/components/site-header";
import { SITE_CONTACT } from "@/config/site";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

type CopyField = "whatsapp" | "email";

function ContactPage() {
  const [copiedField, setCopiedField] = createSignal<CopyField | null>(null);
  let resetTimer: ReturnType<typeof setTimeout> | undefined;

  onSettled(() => () => {
    if (resetTimer) clearTimeout(resetTimer);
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
    <div class="bg-brand-chalk text-brand-visor flex min-h-dvh flex-col">
      <SiteHeader />
      <main class="mx-auto w-full max-w-[1440px] flex-1 px-5 py-12 md:px-6 md:py-16">
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-5">
            <p class="text-muted-foreground text-[11px] tracking-[0.14em] uppercase">
              04 / CONTACT
            </p>
            <h1 class="font-display text-brand-visor mt-3 text-4xl leading-[0.95] font-extrabold tracking-[-0.02em] uppercase md:text-6xl">
              START AN INQUIRY
            </h1>
            <p class="text-brand-visor/75 mt-5 max-w-md text-base leading-relaxed">
              Reach our China team directly via WhatsApp or Business Email for quotes, custom
              sourcing, and on-site factory visit scheduling.
            </p>

            <div class="border-brand-visor/12 divide-brand-visor/12 mt-8 divide-y border-t border-b">
              <div class="flex items-center justify-between py-4">
                <div>
                  <p class="text-muted-foreground text-[11px] tracking-widest uppercase">
                    WhatsApp Direct
                  </p>
                  <p class="text-brand-visor mt-0.5 font-mono text-sm font-medium">
                    {SITE_CONTACT.whatsappDisplay}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_CONTACT.whatsappDisplay, "whatsapp")}
                  class="border-brand-visor/15 bg-card text-brand-visor hover:bg-brand-visor/[0.04] inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors"
                >
                  <Show
                    when={copiedField() === "whatsapp"}
                    fallback={<Copy class="h-3.5 w-3.5" aria-hidden="true" />}
                  >
                    <Check class="text-brand-olive-accent h-3.5 w-3.5" aria-hidden="true" />
                  </Show>
                  <Show when={copiedField() === "whatsapp"} fallback="Copy">
                    Copied
                  </Show>
                </button>
              </div>

              <div class="flex items-center justify-between py-4">
                <div>
                  <p class="text-muted-foreground text-[11px] tracking-widest uppercase">
                    Business Email
                  </p>
                  <p class="text-brand-visor mt-0.5 font-mono text-sm font-medium">
                    {SITE_CONTACT.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_CONTACT.email, "email")}
                  class="border-brand-visor/15 bg-card text-brand-visor hover:bg-brand-visor/[0.04] inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors"
                >
                  <Show
                    when={copiedField() === "email"}
                    fallback={<Copy class="h-3.5 w-3.5" aria-hidden="true" />}
                  >
                    <Check class="text-brand-olive-accent h-3.5 w-3.5" aria-hidden="true" />
                  </Show>
                  <Show when={copiedField() === "email"} fallback="Copy">
                    Copied
                  </Show>
                </button>
              </div>

              <div class="py-4">
                <p class="text-muted-foreground text-[11px] tracking-widest uppercase">
                  Markets &amp; Heritage
                </p>
                <p class="text-brand-visor mt-0.5 text-sm font-medium">
                  China Direct Export · Europe &amp; South America · Since 2006
                </p>
              </div>
            </div>
          </div>

          <div class="lg:col-span-7">
            <div class="border-brand-visor/12 bg-card rounded-xl border p-6 md:p-8">
              <InquiryPanel />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
