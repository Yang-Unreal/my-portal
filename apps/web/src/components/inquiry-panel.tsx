"use client";

import { ArrowRight, Check, Copy, Loader2, Mail, MessageCircle } from "lucide-react";
import { type FormEvent, useState } from "react";
import { toast } from "sonner";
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

export function InquiryPanel({ defaultSector = null, onActionComplete }: InquiryPanelProps) {
  const [sectorId, setSectorId] = useState<SectorId | null>(defaultSector);
  const [factoryVisit, setFactoryVisit] = useState(false);
  const [note, setNote] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [sending, setSending] = useState(false);
  const [sentToEmail, setSentToEmail] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const whatsAppUrl = buildWhatsAppUrl({ sectorId, factoryVisit, note });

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

  const handleSendEmail = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedEmail = buyerEmail.trim();
    if (!trimmedEmail || sending) return;

    setSending(true);
    try {
      const response = await fetch("/api/inquiries/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          sector: getSectorLabel(sectorId),
          factory_visit: factoryVisit,
          note: note.trim() || undefined,
          website: website || undefined,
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
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-brand-visor text-xs font-semibold tracking-wide uppercase">
            1. Select Sector
          </span>
          <span className="text-muted-foreground text-[11px]">Optional</span>
        </div>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {SECTORS.map((sector) => {
            const active = sectorId === sector.id;
            return (
              <button
                key={sector.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSectorId((prev) => (prev === sector.id ? null : sector.id))}
                className={cn(
                  "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-brand-visor bg-brand-visor text-brand-chalk font-semibold"
                    : "border-brand-visor/15 bg-card text-brand-visor/80 hover:border-brand-visor/40 hover:text-brand-visor",
                )}
              >
                {sector.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <button
          type="button"
          role="switch"
          aria-checked={factoryVisit}
          onClick={() => setFactoryVisit((prev) => !prev)}
          className={cn(
            "flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors",
            factoryVisit
              ? "border-brand-visor bg-brand-visor/[0.04]"
              : "border-brand-visor/15 bg-card hover:border-brand-visor/35",
          )}
        >
          <div>
            <p className="text-brand-visor text-xs font-semibold">
              Planning an on-site factory visit in China
            </p>
            <p className="text-muted-foreground mt-0.5 text-[11px]">
              We personally accompany buyers to verified factories.
            </p>
          </div>
          <span
            aria-hidden="true"
            className={cn(
              "flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors",
              factoryVisit ? "bg-brand-visor justify-end" : "bg-brand-visor/15 justify-start",
            )}
          >
            <span
              className={cn(
                "h-4 w-4 rounded-full transition-colors",
                factoryVisit ? "bg-brand-signal" : "bg-card",
              )}
            />
          </span>
        </button>
      </div>

      <div>
        <label
          htmlFor="inquiry-note"
          className="text-brand-visor block text-xs font-semibold tracking-wide uppercase"
        >
          2. Brief Details <span className="text-muted-foreground font-normal">(Optional)</span>
        </label>
        <textarea
          id="inquiry-note"
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="e.g. Target model, quantity, or destination port/country"
          className="border-brand-visor/15 bg-card text-brand-visor placeholder:text-muted-foreground focus:border-brand-visor mt-2 w-full resize-none rounded-lg border px-3 py-2 text-sm transition-colors focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-2.5 pt-1">
        <a
          href={whatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onActionComplete}
          className={cn(
            buttonVariants({ variant: "signal" }),
            "h-11 w-full rounded-lg text-sm font-semibold",
          )}
        >
          <MessageCircle className="mr-1.5 h-4 w-4" aria-hidden="true" />
          Chat on WhatsApp
          <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
        </a>

        <div className="relative flex items-center py-0.5">
          <div className="border-brand-visor/10 flex-grow border-t" />
          <span className="text-muted-foreground px-3 text-[11px] tracking-wider uppercase">
            Or send directly by email
          </span>
          <div className="border-brand-visor/10 flex-grow border-t" />
        </div>

        {sentToEmail ? (
          <div className="border-brand-olive-accent/30 bg-brand-olive-accent/8 rounded-lg border px-4 py-3 text-xs">
            <p className="text-brand-visor font-semibold">Inquiry sent to {SITE_CONTACT.email}</p>
            <p className="text-brand-visor/75 mt-0.5">
              We will reply to <span className="font-medium">{sentToEmail}</span> shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setSentToEmail(null);
                setBuyerEmail("");
              }}
              className="text-brand-olive-accent mt-2 font-semibold underline underline-offset-2"
            >
              Send another email inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSendEmail} className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="hidden"
            />
            <input
              type="email"
              required
              value={buyerEmail}
              onChange={(e) => setBuyerEmail(e.target.value)}
              placeholder="your@company.com"
              aria-label="Your email address"
              className="border-brand-visor/15 bg-card text-brand-visor placeholder:text-muted-foreground focus:border-brand-visor h-10 flex-1 rounded-lg border px-3 text-sm transition-colors focus:outline-none"
            />
            <button
              type="submit"
              disabled={sending}
              className="bg-brand-visor text-brand-chalk hover:bg-brand-olive inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg px-4 text-xs font-semibold transition-colors disabled:opacity-50"
            >
              {sending ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {sending ? "Sending..." : "Send Email"}
            </button>
          </form>
        )}
      </div>

      <div className="flex items-center justify-center gap-2 pt-0.5 text-[11px]">
        <span className="text-muted-foreground">
          Prefer emailing yourself? {SITE_CONTACT.email}
        </span>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="text-brand-visor hover:text-brand-olive-accent inline-flex items-center gap-1 font-medium underline underline-offset-2 transition-colors"
        >
          {copiedEmail ? (
            <Check className="text-brand-olive-accent h-3 w-3" aria-hidden="true" />
          ) : (
            <Copy className="h-3 w-3" aria-hidden="true" />
          )}
          {copiedEmail ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
