import { createMemo, createSignal, For, onSettled, Show } from "solid-js";
import { toast } from "solid-sonner";
import { ArrowRight, Check, Copy, Loader2, Mail, MessageCircle } from "@/components/icons";
import {
  buildWhatsAppUrl,
  getSectorLabel,
  SECTORS,
  type SectorId,
  SITE_CONTACT,
} from "@/config/site";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

interface InquiryPanelProps {
  defaultSector?: SectorId | null;
  defaultEmail?: string;
  onActionComplete?: () => void;
}

export function InquiryPanel(props: InquiryPanelProps) {
  const [sectorId, setSectorId] = createSignal<SectorId | null>(() => props.defaultSector ?? null);
  const [factoryVisit, setFactoryVisit] = createSignal(false);
  const [note, setNote] = createSignal("");
  const [buyerEmail, setBuyerEmail] = createSignal(() => props.defaultEmail ?? "");
  const [website, setWebsite] = createSignal("");
  const [sending, setSending] = createSignal(false);
  const [sentToEmail, setSentToEmail] = createSignal<string | null>(null);
  const [copiedEmail, setCopiedEmail] = createSignal(false);
  let copyTimer: ReturnType<typeof setTimeout> | undefined;

  onSettled(() => () => {
    if (copyTimer) clearTimeout(copyTimer);
  });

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
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => setCopiedEmail(false), 2000);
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
      await api("/api/inquiries/email", {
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

      setSentToEmail(trimmedEmail);
      toast.success(`Inquiry sent to ${SITE_CONTACT.email}`);
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Unable to send email right now. Please try WhatsApp or copy our email.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div class="flex flex-col gap-5">
      <div>
        <div class="flex items-center justify-between">
          <span class="text-ink-mute text-[10px] tracking-[0.18px] uppercase">1. Select Sector</span>
          <span class="text-ink-mute-2 text-[12px]">Optional</span>
        </div>

        <div class="mt-2.5 flex flex-wrap gap-1.5">
          <For each={SECTORS}>
            {(sector) => {
              const active = () => sectorId() === sector.id;
              return (
                <button
                  type="button"
                  aria-pressed={active() ? "true" : "false"}
                  onClick={() => setSectorId((prev) => (prev === sector.id ? null : sector.id))}
                  class={cn(
                    "rounded-[8px] border px-3 py-1.5 text-[13px] font-normal transition-colors duration-200",
                    active()
                      ? "border-ink-charcoal bg-ink-charcoal text-white"
                      : "border-hairline bg-canvas text-ink-mute hover:border-ink/30 hover:text-ink",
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
            "flex w-full items-center justify-between gap-3 rounded-[12px] border px-4 py-3 text-left transition-colors duration-200",
            factoryVisit()
              ? "border-ink/30 bg-canvas-sand"
              : "border-hairline bg-canvas hover:border-ink/20",
          )}
        >
          <div>
            <p class="text-ink text-[14px]">Planning an on-site factory visit in China</p>
            <p class="text-ink-mute mt-0.5 text-[12px]">
              We personally accompany buyers to verified factories.
            </p>
          </div>
          <span
            aria-hidden="true"
            class={cn(
              "flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200",
              factoryVisit() ? "bg-ink-charcoal justify-end" : "bg-hairline justify-start",
            )}
          >
            <span
              class={cn(
                "h-4 w-4 rounded-full transition-colors",
                factoryVisit() ? "bg-ramp-lime" : "bg-canvas",
              )}
            />
          </span>
        </button>
      </div>

      <div>
        <label
          for="inquiry-note"
          class="text-ink-mute block text-[10px] tracking-[0.18px] uppercase"
        >
          2. Brief Details <span class="text-ink-mute-2 lowercase">(optional)</span>
        </label>
        <textarea
          id="inquiry-note"
          rows={2}
          value={note()}
          onInput={(e) => setNote(e.currentTarget.value)}
          placeholder="Target model, estimated volume, or destination port"
          class="border-hairline bg-canvas text-ink placeholder:text-ink-mute-2 focus:border-ink mt-2 w-full resize-none rounded-[10px] border px-3.5 py-2.5 text-sm font-normal transition-colors focus:outline-none"
        />
      </div>

      <div class="flex flex-col gap-3 pt-1">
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
                class="border-hairline bg-canvas text-ink placeholder:text-ink-mute-2 focus:border-ink h-10 flex-1 rounded-[10px] border px-4 text-sm font-normal transition-colors focus:outline-none"
              />
              <button
                type="submit"
                disabled={sending()}
                class="bg-ramp-lime text-on-ramp-lime hover:bg-ramp-lime-hover inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-[12px] px-4 text-[14px] font-normal transition-colors disabled:opacity-50"
              >
                <Show when={sending()} fallback={<Mail class="h-3.5 w-3.5" aria-hidden="true" />}>
                  <Loader2 class="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                </Show>
                {sending() ? "Sending..." : "Send Inquiry"}
              </button>
            </form>
          }
        >
          {(email) => (
            <div class="border-hairline bg-canvas-sand rounded-[12px] border px-4 py-3.5 text-[13px]">
              <p class="text-ink">Inquiry delivered to {SITE_CONTACT.email}</p>
              <p class="text-ink-mute mt-0.5">
                Our team will reply to <span class="text-ink">{email()}</span> shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSentToEmail(null);
                  setBuyerEmail("");
                }}
                class="text-ink mt-2 text-[12px] underline underline-offset-4"
              >
                Send another inquiry
              </button>
            </div>
          )}
        </Show>

        <div class="relative flex items-center py-0.5">
          <div class="border-hairline grow border-t" />
          <span class="text-ink-mute-2 px-3 text-[10px] tracking-[0.18px] uppercase">
            Or connect instantly
          </span>
          <div class="border-hairline grow border-t" />
        </div>

        <a
          href={whatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => props.onActionComplete?.()}
          class="bg-ink-charcoal hover:bg-ink-charcoal/90 inline-flex h-10 w-full items-center justify-center gap-2 rounded-[12px] px-4 text-[14px] font-normal text-white transition-colors"
        >
          <MessageCircle class="text-ramp-lime h-4 w-4" aria-hidden="true" />
          Chat on WhatsApp
          <ArrowRight class="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div class="flex items-center justify-center gap-2 pt-0.5 text-[12px]">
        <span class="text-ink-mute">Direct email: {SITE_CONTACT.email}</span>
        <button
          type="button"
          onClick={handleCopyEmail}
          class="text-ink hover:text-ink-mute inline-flex items-center gap-1 underline underline-offset-2 transition-colors"
        >
          <Show when={copiedEmail()} fallback={<Copy class="h-3 w-3" aria-hidden="true" />}>
            <Check class="text-success h-3 w-3" aria-hidden="true" />
          </Show>
          {copiedEmail() ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
