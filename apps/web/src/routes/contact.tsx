import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { InquiryPanel } from "@/components/inquiry-panel";
import { SiteHeader } from "@/components/site-header";
import { SITE_CONTACT } from "@/config/site";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  const [copiedField, setCopiedField] = useState<"whatsapp" | "email" | null>(null);

  const handleCopy = async (value: string, field: "whatsapp" | "email") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      toast.success(`Copied: ${value}`);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      toast.error(`Please copy manually: ${value}`);
    }
  };

  return (
    <div className="bg-brand-chalk text-brand-visor flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-5 py-12 md:px-6 md:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-muted-foreground text-xs tracking-[0.14em] uppercase">
              04 / CONTACT
            </p>
            <h1 className="font-display text-brand-visor mt-3 text-4xl leading-[0.95] font-extrabold tracking-[-0.02em] uppercase md:text-6xl">
              START AN INQUIRY
            </h1>
            <p className="text-brand-visor/75 mt-5 max-w-md text-base leading-relaxed">
              Reach our China team directly via WhatsApp or Business Email for quotes, custom
              sourcing, and on-site factory visit scheduling.
            </p>

            <div className="border-brand-visor/12 divide-brand-visor/12 mt-8 divide-y border-t border-b">
              <div className="flex items-center justify-between py-4">
                <div>
                  <p className="text-muted-foreground text-[11px] tracking-widest uppercase">
                    WhatsApp Direct
                  </p>
                  <p className="text-brand-visor mt-0.5 font-mono text-sm font-medium">
                    {SITE_CONTACT.whatsappDisplay}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_CONTACT.whatsappDisplay, "whatsapp")}
                  className="border-brand-visor/15 bg-card text-brand-visor hover:bg-brand-visor/[0.04] inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors"
                >
                  {copiedField === "whatsapp" ? (
                    <Check className="text-brand-olive-accent h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {copiedField === "whatsapp" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="flex items-center justify-between py-4">
                <div>
                  <p className="text-muted-foreground text-[11px] tracking-widest uppercase">
                    Business Email
                  </p>
                  <p className="text-brand-visor mt-0.5 font-mono text-sm font-medium">
                    {SITE_CONTACT.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(SITE_CONTACT.email, "email")}
                  className="border-brand-visor/15 bg-card text-brand-visor hover:bg-brand-visor/[0.04] inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors"
                >
                  {copiedField === "email" ? (
                    <Check className="text-brand-olive-accent h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {copiedField === "email" ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="py-4">
                <p className="text-muted-foreground text-[11px] tracking-widest uppercase">
                  Markets &amp; Heritage
                </p>
                <p className="text-brand-visor mt-0.5 text-sm font-medium">
                  China Direct Export · Europe &amp; South America · Since 2006
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-brand-visor/12 bg-card rounded-xl border p-6 md:p-8">
              <InquiryPanel />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
