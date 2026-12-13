import { createMemo, createSignal, For, Show } from "solid-js";
import { toast } from "solid-sonner";
import { ArrowRight, Check, Copy, Loader2, Mail, MessageCircle } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import {
  buildWhatsAppUrl,
  getSectorLabel,
  SECTORS,
  type SectorId,
  SITE_CONTACT,
} from "@/config/site";
import { cn } from "@/lib/utils";

interface InquiryPanelProps {
  defaultSector?: SectorId | null;
  onActionComplete?: () => void;
}

export function InquiryPanel(props: InquiryPanelProps) {
  const [sectorId, setSectorId] = createSignal<SectorId | null>(() => props.defaultSector ?? null);
  const [factoryVisit, setFactoryVisit] = createSignal(false);
  const [note, setNote] = createSignal("");
  const [buyerEmail, setBuyerEmail] = createSignal("");
  const [website, setWebsite] = createSignal("");
  const [sending, setSending] = createSignal(false);
  const [sentToEmail, setSentToEmail] = createSignal<string | null>(null);
  const [copiedEmail, setCopiedEmail] = createSignal(false);

  const whatsAppUrl = createMemo(() =>
    buildWhatsAppUrl({
      sectorId: sectorId(),
      factoryVisit: factoryVisit(),
      note: note(),
    }),
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONTACT.email);
      setCopiedEmail(true);
      toast.success(`Copied ${SITE_CONTACT.email}`);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error(`Please copy email manually: ${SITE_CONTACT.email}`);
    }
  };

  const handleSendEmail = async (e: SubmitEvent) => {
    e.preventDefault();
    const trimmedEmail = buyerEmail().trim();
    if (!trimmedEmail || sending()) return;

    setSending(true);
    try {
      const response = await fetch("/api/inquiries/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          sector: getSectorLabel(sectorId()),
          factory_visit: factoryVisit(),
          note: note().trim() || undefined,
          website: website() || undefined,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to send email right now. Please try WhatsApp or copy our email.",
        );
      }

      setSentToEmail(trimmedEmail);
      toast.success("Inquiry sent to yang@limingcn.com");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to send inquiry");
    } finally {
      setSending(false);
    }
  };

  return (
    <div class="flex flex-col gap-4">
      <div>
        <div class="flex items-center justify-between">
          <span class="text-brand-visor text-xs font-semibold tracking-wide uppercase">
            1. Select Sector
          </span>
          <span class="text-muted-foreground text-[11px]">Optional</span>
        </div>

        <div class="mt-2 flex flex-wrap gap-1.5">
          <For each={SECTORS}>
            {(sector) => {
              const active = () => sectorId() === sector.id;
              return (
                <button
                  type="button"
                  aria-pressed={active() ? "true" : "false"}
                  onClick={() => setSectorId((prev) => (prev === sector.id ? null : sector.id))}
                  class={cn(
                    "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                    active()
                      ? "border-brand-visor bg-brand-visor text-brand-chalk font-semibold"
                      : "border-brand-visor/15 bg-card text-brand-visor/80 hover:border-brand-visor/40 hover:text-brand-visor",
                  )}
                >
                  {sector.label}
                </button>
              );
            }}
          </For>
        </div>
      </div>

      <div>
        <button
          type="button"
          role="switch"
          aria-checked={factoryVisit() ? "true" : "false"}
          onClick={() => setFactoryVisit((prev) => !prev)}
          class={cn(
            "flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors",
            factoryVisit()
              ? "border-brand-visor bg-brand-visor/[0.04]"
              : "border-brand-visor/15 bg-card hover:border-brand-visor/35",
          )}
        >
          <div>
            <p class="text-brand-visor text-xs font-semibold">
              Planning an on-site factory visit in China
            </p>
            <p class="text-muted-foreground mt-0.5 text-[11px]">
              We personally accompany buyers to verified factories.
            </p>
          </div>
          <span
            aria-hidden="true"
            class={cn(
              "flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors",
              factoryVisit() ? "bg-brand-visor justify-end" : "bg-brand-visor/15 justify-start",
            )}
          >
            <span
              class={cn(
                "h-4 w-4 rounded-full transition-colors",
                factoryVisit() ? "bg-brand-signal" : "bg-card",
              )}
            />
          </span>
        </button>
      </div>

      <div>
        <label
          for="inquiry-note"
          class="text-brand-visor block text-xs font-semibold tracking-wide uppercase"
        >
          2. Brief Details <span class="text-muted-foreground font-normal">(Optional)</span>
        </label>
        <textarea
          id="inquiry-note"
          rows={2}
          value={note()}
          onInput={(e) => setNote(e.currentTarget.value)}
          placeholder="e.g. Target model, quantity, or destination port/country"
          class="border-brand-visor/15 bg-card text-brand-visor placeholder:text-muted-foreground focus:border-brand-visor mt-2 w-full resize-none rounded-lg border px-3 py-2 text-sm transition-colors focus:outline-none"
        />
      </div>

      <div class="flex flex-col gap-2.5 pt-1">
        <a
          href={whatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => props.onActionComplete?.()}
          class={cn(
            buttonVariants({ variant: "signal" }),
            "h-11 w-full rounded-lg text-sm font-semibold",
          )}
        >
          <MessageCircle class="mr-1.5 h-4 w-4" aria-hidden="true" />
          Chat on WhatsApp
          <ArrowRight class="ml-1.5 h-4 w-4" aria-hidden="true" />
        </a>

        <div class="relative flex items-center py-0.5">
          <div class="border-brand-visor/10 grow border-t" />
          <span class="text-muted-foreground px-3 text-[11px] tracking-wider uppercase">
            Or send directly by email
          </span>
          <div class="border-brand-visor/10 grow border-t" />
        </div>

        <Show
          when={sentToEmail()}
          fallback={
            <form onSubmit={handleSendEmail} class="flex flex-col gap-2 sm:flex-row">
              <div aria-hidden="true" class="hidden">
                <input
                  type="text"
                  tabindex={-1}
                  autocomplete="off"
                  value={website()}
                  onInput={(e) => setWebsite(e.currentTarget.value)}
                />
              </div>
              <input
                type="email"
                required
                value={buyerEmail()}
                onInput={(e) => setBuyerEmail(e.currentTarget.value)}
                placeholder="your@company.com"
                aria-label="Your email address"
                class="border-brand-visor/15 bg-card text-brand-visor placeholder:text-muted-foreground focus:border-brand-visor h-10 flex-1 rounded-lg border px-3 text-sm transition-colors focus:outline-none"
              />
              <button
                type="submit"
                disabled={sending()}
                class="bg-brand-visor text-brand-chalk hover:bg-brand-olive inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg px-4 text-xs font-semibold transition-colors disabled:opacity-50"
              >
                <Show when={sending()} fallback={<Mail class="h-3.5 w-3.5" aria-hidden="true" />}>
                  <Loader2 class="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                </Show>
                {sending() ? "Sending..." : "Send Email"}
              </button>
            </form>
          }
        >
          {(email) => (
            <div class="border-brand-olive-accent/30 bg-brand-olive-accent/8 rounded-lg border px-4 py-3 text-xs">
              <p class="text-brand-visor font-semibold">Inquiry sent to {SITE_CONTACT.email}</p>
              <p class="text-brand-visor/75 mt-0.5">
                We will reply to <span class="font-medium">{email()}</span> shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSentToEmail(null);
                  setBuyerEmail("");
                }}
                class="text-brand-olive-accent mt-2 font-semibold underline underline-offset-2"
              >
                Send another email inquiry
              </button>
            </div>
          )}
        </Show>
      </div>

      <div class="flex items-center justify-center gap-2 pt-0.5 text-[11px]">
        <span class="text-muted-foreground">Prefer emailing yourself? {SITE_CONTACT.email}</span>
        <button
          type="button"
          onClick={handleCopyEmail}
          class="text-brand-visor hover:text-brand-olive-accent inline-flex items-center gap-1 font-medium underline underline-offset-2 transition-colors"
        >
          <Show when={copiedEmail()} fallback={<Copy class="h-3 w-3" aria-hidden="true" />}>
            <Check class="text-brand-olive-accent h-3 w-3" aria-hidden="true" />
          </Show>
          {copiedEmail() ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
